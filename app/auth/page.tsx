'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity, Mail, Lock, Github, CheckCircle2, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { auth, isFirebaseConfigured } from '@/lib/firebase'
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider,
  GithubAuthProvider 
} from 'firebase/auth'

export default function AuthPage() {
  const [isLoading, setIsLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const isConfigured = isFirebaseConfigured()

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isConfigured) {
      alert('Firebase configuration is missing. Please set NEXT_PUBLIC_FIREBASE_API_KEY.')
      return
    }
    setIsLoading(true)
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password)
      } else {
        await signInWithEmailAndPassword(auth, email, password)
      }
      window.location.href = '/dashboard'
    } catch (error: any) {
      console.error('Auth error:', error)
      if (error.code === 'auth/operation-not-allowed') {
        alert('Firebase Error: Email/Password sign-in is not enabled in your Firebase Console. Please go to Authentication > Sign-in method and enable "Email/Password".')
      } else {
        alert(error.message || 'Authentication failed')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleSocialLogin = async (providerName: 'google' | 'github') => {
    if (!isConfigured) {
      alert('Firebase configuration is missing.')
      return
    }
    setIsLoading(true)
    try {
      const provider = providerName === 'google' ? new GoogleAuthProvider() : new GithubAuthProvider()
      await signInWithPopup(auth, provider)
      window.location.href = '/dashboard'
    } catch (error: any) {
      console.error('Social login error:', error)
      if (error.code === 'auth/configuration-not-found') {
        alert(`Firebase Error: The ${providerName} provider is not enabled in your Firebase Console. Please go to Authentication > Sign-in method and enable it.`)
      } else if (error.code === 'auth/operation-not-allowed') {
        alert(`Firebase Error: This operation is not allowed. Please check your Firebase Console settings.`)
      } else {
        alert(error.message || 'Social login failed')
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemoLogin = (role: 'freelancer' | 'client') => {
    const target = role === 'client' ? '/client/dashboard' : '/dashboard'
    window.location.href = target
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.05),transparent)]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <Activity className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight">PULSE</span>
          </Link>
          <h2 className="text-2xl font-bold">Welcome back</h2>
          <p className="text-muted-foreground">Enter your email to sign in to your dashboard</p>
        </div>

        {!isConfigured && (
          <div className="mb-6 p-4 rounded-xl border border-amber-500/20 bg-amber-500/10 text-amber-200 text-sm flex gap-3 items-start">
            <AlertCircle className="h-5 w-5 shrink-0" />
            <div className="space-y-1">
              <p className="font-bold">Firebase not configured</p>
              <p className="opacity-80">Please set NEXT_PUBLIC_FIREBASE_API_KEY and other variables in your environment to enable authentication.</p>
            </div>
          </div>
        )}

        <Card className="border-white/10 bg-white/[0.02] backdrop-blur-xl">
          <CardHeader>
            <CardTitle>{isSignUp ? 'Create Account' : 'Sign In'}</CardTitle>
            <CardDescription>
              {isSignUp ? 'Join Pulse to start tracking your work.' : 'Welcome back to your dashboard.'}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleAuth} className="space-y-4">
              <div className="space-y-2">
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <Button className="w-full" type="submit" disabled={isLoading || !isConfigured}>
                {isLoading ? 'Processing...' : (isSignUp ? 'Sign Up' : 'Sign In')}
              </Button>
            </form>

            <div className="text-center">
              <button 
                onClick={() => setIsSignUp(!isSignUp)}
                className="text-xs text-primary hover:underline"
              >
                {isSignUp ? 'Already have an account? Sign In' : 'Don\'t have an account? Sign Up'}
              </button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/10" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="w-full" disabled={isLoading || !isConfigured} onClick={() => handleSocialLogin('google')}>
                <Activity className="mr-2 h-4 w-4" />
                Google
              </Button>
              <Button variant="outline" className="w-full" disabled={isLoading || !isConfigured} onClick={() => handleSocialLogin('github')}>
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Button>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest">Explore without keys</p>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="secondary" size="sm" onClick={() => handleDemoLogin('freelancer')} className="text-xs">
                  Demo Freelancer
                </Button>
                <Button variant="secondary" size="sm" onClick={() => handleDemoLogin('client')} className="text-xs">
                  Demo Client
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <button 
            onClick={() => alert('Pulse is currently in private beta. Please contact our team at sales@pulse.io to request access.')}
            className="text-primary hover:underline"
          >
            Contact sales
          </button>
        </div>

        {isConfigured && (
          <div className="mt-4 p-3 rounded-lg bg-white/5 border border-white/10 text-[10px] text-muted-foreground">
            <p className="font-bold mb-1 uppercase tracking-widest">Troubleshooting Auth</p>
            <p className="mb-2">If you see &quot;auth/configuration-not-found&quot;, ensure Google/GitHub are enabled in your Firebase Console under Authentication &gt; Sign-in method.</p>
            <p>If you see &quot;auth/operation-not-allowed&quot;, ensure &quot;Email/Password&quot; is enabled in the same section.</p>
          </div>
        )}
      </motion.div>
    </div>
  )
}
