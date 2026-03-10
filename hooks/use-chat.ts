'use client'

import { useState, useEffect } from 'react'
import { getSupabase, isSupabaseConfigured } from '@/lib/supabase'
import { Message } from '@/types/chat'

export function useChat(projectId: string, currentUserId: string) {
  const [messages, setMessages] = useState<Message[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const isConfigured = isSupabaseConfigured()

  useEffect(() => {
    if (!isConfigured) return

    const supabase = getSupabase()
    
    const fetchMessages = async () => {
      try {
        const { data, error } = await supabase
          .from('messages')
          .select('*')
          .eq('project_id', projectId)
          .order('created_at', { ascending: true })
        
        if (error) throw error
        if (data) setMessages(data)
      } catch (error) {
        console.error('Error fetching messages:', error)
      }
    }

    fetchMessages()

    const channel = supabase
      .channel(`project_chat_${projectId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages', filter: `project_id=eq.${projectId}` },
        (payload) => {
          setMessages((prev) => [...prev, payload.new as Message])
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [projectId, isConfigured])

  const sendMessage = async (content: string) => {
    if (!content.trim() || !isConfigured) return

    setIsLoading(true)
    const supabase = getSupabase()
    
    const { error } = await supabase.from('messages').insert({
      project_id: projectId,
      sender_id: currentUserId,
      content: content.trim()
    })

    setIsLoading(false)
    if (error) throw error
  }

  return {
    messages,
    isLoading,
    isConfigured,
    sendMessage
  }
}
