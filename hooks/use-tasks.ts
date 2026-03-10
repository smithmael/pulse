'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Task, TaskStatus, TaskPriority, Comment } from '@/types'

export function useTasks(projectId: string) {
  const [tasks, setTasks] = useState<Task[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const { data, error } = await supabase
          .from('tasks')
          .select('*')
          .eq('project_id', projectId)
          .order('created_at', { ascending: false })
        
        if (error) throw error
        
        if (data) {
          const formattedTasks = data.map((t: any) => ({
            ...t,
            status: t.status === 'todo' ? 'Open' : t.status === 'in_progress' ? 'In Progress' : t.status === 'done' ? 'Done' : t.status,
            priority: t.priority || 'Medium',
            comments: t.comments || []
          }))
          setTasks(formattedTasks)
        }
      } catch (err: any) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    fetchTasks()

    const channel = supabase
      .channel(`tasks_${projectId}`)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks', filter: `project_id=eq.${projectId}` },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            setTasks((prev) => [payload.new as Task, ...prev])
          } else if (payload.eventType === 'UPDATE') {
            setTasks((prev) => prev.map(t => t.id === payload.new.id ? payload.new as Task : t))
          } else if (payload.eventType === 'DELETE') {
            setTasks((prev) => prev.filter(t => t.id !== payload.old.id))
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [projectId])

  const addTask = async (title: string) => {
    const newTask = {
      title: title.trim(),
      project_id: projectId,
      status: 'Open' as TaskStatus,
      priority: 'Medium' as TaskPriority,
      description: '',
      comments: []
    }

    const { data, error } = await supabase.from('tasks').insert(newTask).select().single()
    if (error) throw error

    if (data) {
      await supabase.from('activity_logs').insert({
        project_id: projectId,
        type: 'task_update',
        content: `Added task: ${title}`,
      })
    }
    return data
  }

  const updateTask = async (id: string, updates: Partial<Task>) => {
    const { error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', id)

    if (error) throw error
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t))
  }

  const toggleTask = async (task: Task) => {
    const newStatus: TaskStatus = task.status === 'Done' ? 'Open' : 'Done'
    await updateTask(task.id, { status: newStatus })

    if (newStatus === 'Done') {
      await supabase.from('activity_logs').insert({
        project_id: projectId,
        type: 'milestone',
        content: `Completed task: ${task.title}`,
      })
    }
  }

  const addComment = async (taskId: string, text: string) => {
    const task = tasks.find(t => t.id === taskId)
    if (!task) return

    const comment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      text: text.trim(),
      user: 'You',
      created_at: new Date().toISOString()
    }

    const updatedComments = [...(task.comments || []), comment]
    await updateTask(taskId, { comments: updatedComments })
  }

  const deleteTask = async (id: string) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id)
    if (error) throw error
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return {
    tasks,
    isLoading,
    error,
    addTask,
    updateTask,
    toggleTask,
    addComment,
    deleteTask
  }
}
