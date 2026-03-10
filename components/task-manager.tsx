'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { 
  CheckCircle2, 
  Circle, 
  Plus, 
  Trash2, 
  MessageSquare,
  ChevronDown,
  ChevronUp,
  Send
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useTasks } from '@/hooks/use-tasks'
import { Task, TaskStatus, TaskPriority } from '@/types'

export function TaskManager({ projectId }: { projectId: string }) {
  const { 
    tasks, 
    isLoading, 
    addTask, 
    updateTask, 
    toggleTask, 
    addComment, 
    deleteTask 
  } = useTasks(projectId)
  
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null)
  const [newComment, setNewComment] = useState('')

  const handleAddTask = async () => {
    if (!newTaskTitle.trim()) return
    await addTask(newTaskTitle)
    setNewTaskTitle('')
  }

  const handleAddComment = async (taskId: string) => {
    if (!newComment.trim()) return
    await addComment(taskId, newComment)
    setNewComment('')
  }

  if (isLoading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-8 w-48 bg-white/5 rounded" />
        <div className="h-12 w-full bg-white/5 rounded" />
        <div className="space-y-2">
          {[1, 2, 3].map(i => <div key={i} className="h-16 w-full bg-white/5 rounded" />)}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold">Project Tasks</h3>
        <Badge variant="outline" className="rounded-full">
          {tasks.filter(t => t.status === 'Done').length}/{tasks.length} Done
        </Badge>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="What needs to be done?"
          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
        />
        <Button size="icon" onClick={handleAddTask}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="group"
            >
              <Card className={cn(
                "border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all",
                task.status === 'Done' && "opacity-50"
              )}>
                <CardContent className="p-0">
                  <div className="p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <button 
                        onClick={() => toggleTask(task)}
                        className={cn(
                          "transition-colors",
                          task.status === 'Done' ? "text-emerald-500" : "text-muted-foreground hover:text-primary"
                        )}
                      >
                        {task.status === 'Done' ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                      </button>
                      <div className="flex flex-col">
                        <span className={cn(
                          "text-sm font-medium",
                          task.status === 'Done' && "line-through"
                        )}>
                          {task.title}
                        </span>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className={cn(
                            "text-[10px] px-1.5 py-0 h-4 rounded-full font-normal",
                            task.priority === 'High' ? "bg-red-500/10 text-red-500 border-red-500/20" :
                            task.priority === 'Medium' ? "bg-amber-500/10 text-amber-500 border-amber-500/20" :
                            "bg-blue-500/10 text-blue-500 border-blue-500/20"
                          )}>
                            {task.priority}
                          </Badge>
                          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                            {task.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-muted-foreground"
                        onClick={() => setExpandedTaskId(expandedTaskId === task.id ? null : task.id)}
                      >
                        {expandedTaskId === task.id ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => deleteTask(task.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {expandedTaskId === task.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden border-t border-white/5"
                      >
                        <div className="p-4 space-y-4 bg-white/[0.02]">
                          {/* Status & Priority Selectors */}
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Status</label>
                              <select 
                                value={task.status}
                                onChange={(e) => updateTask(task.id, { status: e.target.value as TaskStatus })}
                                className="w-full bg-white/5 border border-white/10 rounded-md py-1 px-2 text-xs focus:outline-none"
                              >
                                {['Open', 'In Progress', 'Blocked', 'Review', 'Done'].map(s => (
                                  <option key={s} value={s} className="bg-zinc-900">{s}</option>
                                ))}
                              </select>
                            </div>
                            <div className="space-y-1.5">
                              <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Priority</label>
                              <select 
                                value={task.priority}
                                onChange={(e) => updateTask(task.id, { priority: e.target.value as TaskPriority })}
                                className="w-full bg-white/5 border border-white/10 rounded-md py-1 px-2 text-xs focus:outline-none"
                              >
                                {['Low', 'Medium', 'High'].map(p => (
                                  <option key={p} value={p} className="bg-zinc-900">{p}</option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {/* Description */}
                          <div className="space-y-1.5">
                            <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Description</label>
                            <textarea 
                              placeholder="Add detailed task description..."
                              className="w-full bg-white/5 border border-white/10 rounded-md p-2 text-xs min-h-[80px] focus:outline-none focus:ring-1 focus:ring-primary/50"
                              value={task.description || ''}
                              onChange={(e) => updateTask(task.id, { description: e.target.value })}
                            />
                          </div>

                          {/* Comments */}
                          <div className="space-y-3">
                            <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold flex items-center gap-2">
                              <MessageSquare className="h-3 w-3" />
                              Comments
                            </label>
                            <div className="space-y-2">
                              {task.comments?.map((comment) => (
                                <div key={comment.id} className="bg-white/5 rounded-lg p-2 text-[11px]">
                                  <div className="flex justify-between mb-1 opacity-50">
                                    <span className="font-bold">{comment.user}</span>
                                    <span>{new Date(comment.created_at).toLocaleDateString()}</span>
                                  </div>
                                  <p className="text-muted-foreground">{comment.text}</p>
                                </div>
                              ))}
                            </div>
                            <div className="flex gap-2">
                              <input 
                                type="text"
                                placeholder="Add a comment..."
                                className="flex-1 bg-white/5 border border-white/10 rounded-md px-3 py-1.5 text-xs focus:outline-none"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleAddComment(task.id)}
                              />
                              <Button size="icon" className="h-8 w-8" onClick={() => handleAddComment(task.id)}>
                                <Send className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
