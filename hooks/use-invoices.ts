'use client'

import { useState, useEffect } from 'react'
import { getSupabase, isSupabaseConfigured } from '@/lib/supabase'
import { Invoice } from '@/types'

export function useInvoices(projectId: string) {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const isConfigured = isSupabaseConfigured()

  useEffect(() => {
    if (!isConfigured) return

    const fetchInvoices = async () => {
      try {
        const supabase = getSupabase()
        const { data, error } = await supabase
          .from('invoices')
          .select('*')
          .eq('project_id', projectId)
          .order('created_at', { ascending: false })
        
        if (error) throw error
        if (data) setInvoices(data)
      } catch (error) {
        console.error('Error fetching invoices:', error)
      }
    }
    fetchInvoices()
  }, [projectId, isConfigured])

  const createInvoice = async (amount: number = 1250.00) => {
    if (!isConfigured) return
    setIsLoading(true)
    try {
      const supabase = getSupabase()
      const { data, error } = await supabase.from('invoices').insert({
        project_id: projectId,
        amount,
        status: 'sent',
        due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      }).select().single()

      if (error) throw error
      if (data) setInvoices(prev => [data, ...prev])
      return data
    } catch (error: any) {
      console.error('Error creating invoice:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return {
    invoices,
    isLoading,
    isConfigured,
    createInvoice
  }
}
