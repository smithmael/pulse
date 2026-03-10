'use client'

import { supabase } from '@/lib/supabase'
import { Project } from '@/types'

export const projectService = {
  async getAll() {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data as Project[]
  },

  async getById(id: string) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data as Project
  },

  async create(project: Partial<Project>) {
    const { data, error } = await supabase
      .from('projects')
      .insert({
        ...project,
        progress: 0,
        status: 'active',
        pulse: 'healthy',
        lastActivity: 'Just now'
      })
      .select()
      .single()
    
    if (error) throw error
    return data as Project
  }
}
