'use client'

import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { ArrowRight, Shield, Zap, Globe, Activity } from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">PULSE</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/auth">
            Login
          </Link>
          <Button asChild size="sm">
            <Link href="/auth">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 px-4">
          <div className="container mx-auto">
            <div className="flex flex-col items-center space-y-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse" />
                  Now in Private Beta
                </div>
                <h1 className="text-4xl font-display font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                  Automated <span className="text-emerald-500">Proof-of-Work</span> <br />
                  for the Modern Freelancer
                </h1>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                  Stop sending status updates. Pulse automatically tracks your activity and builds a live, transparent dashboard for your clients.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button size="lg" className="h-12 px-8 text-base" asChild>
                  <Link href="/auth">
                    Start Your Pulse <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="h-12 px-8 text-base" asChild>
                  <Link href="/portal/demo-project">
                    View Demo Portal
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-white/[0.02] border-y border-white/5">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-3">
              <FeatureCard 
                icon={<Zap className="h-6 w-6 text-emerald-500" />}
                title="Auto-Tracking"
                description="Connect GitHub, Figma, or VS Code. Pulse logs your activity in real-time without you lifting a finger."
              />
              <FeatureCard 
                icon={<Shield className="h-6 w-6 text-emerald-500" />}
                title="Proof of Effort"
                description="Verified logs that prove you're working. Build bulletproof trust with even the most demanding clients."
              />
              <FeatureCard 
                icon={<Globe className="h-6 w-6 text-emerald-500" />}
                title="Magic Portals"
                description="Share a passwordless link with your client. They see a beautiful, live timeline of your progress."
              />
            </div>
          </div>
        </section>

        {/* Bento Grid Preview */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
              <div className="md:col-span-2 rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8 flex flex-col justify-between overflow-hidden relative">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">The Live Feed</h3>
                  <p className="text-muted-foreground">Real-time activity stream for your clients.</p>
                </div>
                <div className="mt-8 space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5 animate-pulse">
                      <div className="w-10 h-10 rounded-full bg-emerald-500/20" />
                      <div className="space-y-2 flex-1">
                        <div className="h-4 w-1/3 bg-white/10 rounded" />
                        <div className="h-3 w-2/3 bg-white/5 rounded" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-emerald-500/10 p-8 flex flex-col justify-center items-center text-center space-y-4">
                <div className="w-20 h-20 rounded-full bg-emerald-500 flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.4)]">
                  <Activity className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold">98%</h3>
                <p className="text-muted-foreground">Client satisfaction increase reported by beta users.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-6 border-t border-white/5">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© 2026 Pulse. Built for the future of work.</p>
          <div className="flex gap-4">
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Twitter</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-primary">GitHub</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group p-8 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}
