'use client'

import { useEffect } from 'react'
import { getSupabase, isSupabaseConfigured } from '@/lib/supabase'

export default function AuthCallbackPage() {
  useEffect(() => {
    if (!isSupabaseConfigured()) {
      window.location.href = '/auth'
      return
    }

    const handleCallback = async () => {
      try {
        const supabase = getSupabase()
        const { data: { session }, error } = await supabase.auth.getSession()
        
        if (error) throw error
        
        if (session) {
          // Fetch user role
          const { data: profile, error: profileError } = await supabase
            .from('profiles')
            .select('user_role')
            .eq('id', session.user.id)
            .single()

          if (profileError && profileError.code !== 'PGRST116') {
            console.error('Error fetching profile:', profileError)
          }

          const target = profile?.user_role === 'client' ? '/client/dashboard' : '/dashboard'

          if (window.opener) {
            window.opener.postMessage({ type: 'SUPABASE_AUTH_SUCCESS', target }, '*')
            window.close()
          } else {
            window.location.href = target
          }
        } else {
          console.warn('No session found in callback')
          window.location.href = '/auth'
        }
      } catch (error: any) {
        console.error('Auth callback error:', error)
        const message = error.message === 'Failed to fetch'
          ? 'Network error: Could not reach Supabase. Please check your internet connection and Supabase URL configuration.'
          : error.message || 'Authentication failed'
        alert(message)
        window.location.href = '/auth'
      }
    }
    handleCallback()
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground">Completing sign in...</p>
      </div>
    </div>
  )
}
