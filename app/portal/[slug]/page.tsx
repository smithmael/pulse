'use client'

import { motion } from 'motion/react'
import { 
  Activity, 
  Shield, 
  Clock, 
  Github, 
  MessageSquare, 
  FileText,
  Calendar,
  ChevronRight,
  Download,
  CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { use } from 'react'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { TaskManager } from '@/components/task-manager'
import { ProjectChat } from '@/components/project-chat'
import { InvoicingSystem } from '@/components/invoicing-system'
import { ProjectInsights } from '@/components/project-insights'
import { PulseIndicator } from '@/components/pulse-indicator'

import { INITIAL_PROJECTS, PROJECT_HEALTH_DATA } from '@/constants'
import { ActivityLog, Project } from '@/types'

// Mock Data for a specific project
const PROJECT_DATA = {
  name: 'E-commerce Redesign',
  client: 'Stellar Shop',
  freelancer: 'John Doe',
  status: 'In Progress',
  startDate: 'Feb 12, 2026',
  progress: 75,
  pulse: 'healthy' as Project['pulse'],
  stats: [
    { label: 'Total Hours', value: '42.5' },
    { label: 'Commits', value: '124' },
    { label: 'Design Iterations', value: '12' },
  ]
}

const TIMELINE: ActivityLog[] = [
  { id: '1', type: 'commit', content: 'Updated checkout flow logic', time: '12m ago', project: 'E-commerce Redesign' },
  { id: '2', type: 'figma', content: 'Modified hero section typography', time: '45m ago', project: 'E-commerce Redesign' },
  { id: '3', type: 'milestone', content: 'Sprint 2 Completed', time: '4h ago', project: 'E-commerce Redesign' },
  { id: '4', type: 'commit', content: 'Fixed navigation bug', time: '1d ago', project: 'E-commerce Redesign' },
  { id: '5', type: 'manual', content: 'Weekly Sync', time: '2d ago', project: 'E-commerce Redesign' },
]

export default function ClientPortalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back()
    } else {
      window.location.href = '/'
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={handleBack}
              className="flex items-center gap-4 hover:opacity-80 transition-opacity focus:outline-none group"
            >
              <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.3)] group-hover:scale-105 transition-transform">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div className="text-left">
                <h1 className="font-display font-bold text-xl tracking-tight">PULSE PORTAL</h1>
                <p className="text-xs text-muted-foreground uppercase tracking-widest">Live Project Transparency</p>
              </div>
            </button>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end mr-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-medium text-emerald-500 uppercase">Live Connection</span>
              </div>
              <p className="text-[10px] text-muted-foreground">Updated seconds ago</p>
            </div>
            <Button variant="outline" size="sm" className="rounded-full">
              <MessageSquare className="mr-2 h-4 w-4" />
              Contact John
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 space-y-12 max-w-6xl">
        {/* Project Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge variant="success" className="rounded-full px-4 py-1">Active Project</Badge>
                <PulseIndicator status={PROJECT_DATA.pulse} />
                <span className="text-muted-foreground text-sm flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> Started {PROJECT_DATA.startDate}
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold">{PROJECT_DATA.name}</h2>
              <p className="text-xl text-muted-foreground max-w-2xl">
                A complete overhaul of the Stellar Shop e-commerce experience, focusing on conversion and mobile performance.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {PROJECT_DATA.stats.map((stat) => (
                <div key={stat.label} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{stat.label}</p>
                  <p className="text-3xl font-display font-bold">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="border-white/5 bg-white/[0.02]">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="h-5 w-5 text-emerald-500" />
                    Pulse Guarantee
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground leading-relaxed">
                  All work shown here is verified by our real-time tracking engine. You only pay for verified progress.
                </CardContent>
              </Card>
              <Card className="border-white/5 bg-white/[0.02]">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    Next Milestone
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground leading-relaxed">
                  <p className="font-bold text-white">Checkout V2 Implementation</p>
                  <p>Target: March 15, 2026</p>
                </CardContent>
              </Card>
            </div>

            <div className="pt-8 border-t border-white/5">
              <TaskManager projectId={slug} />
            </div>

            <div className="pt-8 border-t border-white/5">
              <InvoicingSystem projectId={slug} isFreelancer={false} />
            </div>
          </div>

          <div className="space-y-8">
            <Card className="border-white/5 bg-white/[0.02] h-fit">
              <CardHeader>
                <CardTitle className="text-lg">Project Health</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Overall Progress</span>
                    <span className="font-bold">{PROJECT_DATA.progress}%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${PROJECT_DATA.progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Next Milestone</span>
                    <span className="text-sm font-medium">Checkout V2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Estimated Delivery</span>
                    <span className="text-sm font-medium">Mar 24, 2026</span>
                  </div>
                </div>

                <Button className="w-full mt-4" variant="secondary">
                  <Download className="mr-2 h-4 w-4" />
                  Download Report
                </Button>
              </CardContent>
            </Card>

            <ProjectInsights projectData={PROJECT_DATA} />
            <ProjectChat projectId={slug} currentUserId="client-id" />
          </div>
        </section>

        {/* Live Timeline */}
        <section className="space-y-8">
          <div className="flex items-end justify-between">
            <div className="space-y-1">
              <h3 className="text-2xl font-bold">Proof of Work</h3>
              <p className="text-muted-foreground">Real-time activity log verified by Pulse.</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-emerald-500" />
              Verified Activity
            </div>
          </div>

          <div className="space-y-12 relative">
            <div className="absolute left-[19px] top-2 bottom-2 w-px bg-white/5" />
            
            {TIMELINE.map((item, idx) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex gap-8 relative"
              >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 border-4 border-background",
                  item.type === 'commit' ? "bg-emerald-500/20 text-emerald-500" :
                  item.type === 'figma' ? "bg-purple-500/20 text-purple-500" :
                  item.type === 'milestone' ? "bg-amber-500/20 text-amber-500" :
                  "bg-blue-500/20 text-blue-500"
                )}>
                  {item.type === 'commit' ? <Github className="h-5 w-5" /> : 
                   item.type === 'figma' ? <Activity className="h-5 w-5" /> : 
                   item.type === 'milestone' ? <CheckCircle2 className="h-5 w-5" /> :
                   <MessageSquare className="h-5 w-5" />}
                </div>
                
                <div className="flex-1 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <h4 className="font-bold text-lg">{item.content}</h4>
                      <Badge variant="outline" className="text-[10px] uppercase tracking-widest opacity-50">{item.type}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {item.time}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 mt-24">
        <div className="container mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 opacity-50">
            <Activity className="h-4 w-4" />
            <span className="font-display font-bold tracking-tight">PULSE</span>
          </div>
          <p className="text-sm text-muted-foreground">
            This portal is a live view of work in progress. All activity is verified by the Pulse Proof-of-Work engine.
          </p>
        </div>
      </footer>
    </div>
  )
}

