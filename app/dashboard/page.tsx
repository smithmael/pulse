'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { 
  Activity, 
  Plus, 
  Search, 
  Settings, 
  LogOut, 
  ExternalLink,
  Clock,
  CheckCircle2,
  AlertCircle,
  MoreVertical,
  Github,
  Link as LinkIcon,
  Filter,
  ArrowUpDown
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { usePulseStore } from '@/store/use-pulse-store'

// Mock Data
const INITIAL_PROJECTS = [
  {
    id: '1',
    name: 'E-commerce Redesign',
    client: 'Stellar Shop',
    status: 'active',
    pulse: 'healthy',
    lastActivity: '12m ago',
    lastActivityTimestamp: Date.now() - 12 * 60 * 1000,
    progress: 75,
  },
  {
    id: '2',
    name: 'Mobile App API',
    client: 'FinTech Pro',
    status: 'active',
    pulse: 'warning',
    lastActivity: '4h ago',
    lastActivityTimestamp: Date.now() - 4 * 60 * 60 * 1000,
    progress: 40,
  },
  {
    id: '3',
    name: 'Brand Identity',
    client: 'Lumina Creative',
    status: 'completed',
    pulse: 'none',
    lastActivity: '2d ago',
    lastActivityTimestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
    progress: 100,
  }
]

const INITIAL_ACTIVITY = [
  { id: '1', type: 'commit', content: 'Updated checkout flow logic', time: '12m ago', project: 'E-commerce Redesign' },
  { id: '2', type: 'figma', content: 'Modified hero section typography', time: '45m ago', project: 'E-commerce Redesign' },
  { id: '3', type: 'manual', content: 'Client meeting: Sprint 3 review', time: '2h ago', project: 'Mobile App API' },
]

import { CreateProjectModal } from '@/components/create-project-modal'
import { ProjectChat } from '@/components/project-chat'
import { InvoicingSystem } from '@/components/invoicing-system'
import { TaskManager } from '@/components/task-manager'
import { ProjectInsights } from '@/components/project-insights'

export default function DashboardPage() {
  const {
    searchQuery,
    setSearchQuery,
    sortBy,
    setSortBy,
    filterStatus,
    setFilterStatus,
    activities,
    setActivities,
    addActivity,
    selectedProjectId,
    setSelectedProjectId
  } = usePulseStore()

  const [isHydrated, setIsHydrated] = useState(false)
  const isConfigured = isSupabaseConfigured()

  // Handle hydration for persisted store
  useEffect(() => {
    setIsHydrated(true)
    if (activities.length === 0) {
      setActivities(INITIAL_ACTIVITY)
    }
  }, [activities.length, setActivities])

  // Real-time Activity Feed
  useEffect(() => {
    if (!isConfigured || !isHydrated) return

    const channel = supabase
      .channel('activity_logs_changes')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'activity_logs' },
        (payload: any) => {
          const newActivity = {
            id: payload.new.id,
            type: payload.new.type,
            content: payload.new.content,
            time: 'Just now',
            project: 'Project Updated', // In a real app, you'd fetch the project name
          }
          addActivity(newActivity)
        }
      )
      .subscribe((status, err) => {
        if (err) {
          console.error('Real-time activity feed subscription error:', err)
        }
      })

    return () => {
      supabase.removeChannel(channel)
    }
  }, [isConfigured, isHydrated, addActivity])

  if (!isHydrated) return null

  const filteredProjects = INITIAL_PROJECTS
    .filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           p.client.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesFilter = filterStatus === 'all' || p.status === filterStatus
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      if (sortBy === 'status') return a.status.localeCompare(b.status)
      if (sortBy === 'pulse') {
        const pulseOrder = { healthy: 0, warning: 1, none: 2 }
        return pulseOrder[a.pulse as keyof typeof pulseOrder] - pulseOrder[b.pulse as keyof typeof pulseOrder]
      }
      return b.lastActivityTimestamp - a.lastActivityTimestamp
    })

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 hidden lg:flex flex-col p-6 space-y-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Activity className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">PULSE</span>
        </Link>

        <nav className="flex-1 space-y-2">
          <NavItem icon={<Activity className="h-4 w-4" />} label="Dashboard" active />
          <NavItem icon={<CheckCircle2 className="h-4 w-4" />} label="Projects" />
          <NavItem icon={<Clock className="h-4 w-4" />} label="Timeline" />
          <NavItem icon={<Settings className="h-4 w-4" />} label="Settings" />
        </nav>

        <div className="pt-6 border-t border-white/5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 font-bold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">Free Plan</p>
            </div>
          </div>
          <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive" size="sm">
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-8 bg-background/50 backdrop-blur-xl sticky top-0 z-10">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search projects..."
              className="w-full bg-white/5 border border-white/10 rounded-full py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4">
            <CreateProjectModal />
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-display font-bold">Freelancer Home</h1>
              <p className="text-muted-foreground">Welcome back, John. You have {filteredProjects.filter(p => p.pulse === 'healthy').length} healthy projects today.</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center bg-white/5 border border-white/10 rounded-lg p-1">
                <Button 
                  variant={filterStatus === 'all' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className="h-7 text-[10px] px-3 rounded-md"
                  onClick={() => setFilterStatus('all')}
                >
                  All
                </Button>
                <Button 
                  variant={filterStatus === 'active' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className="h-7 text-[10px] px-3 rounded-md"
                  onClick={() => setFilterStatus('active')}
                >
                  Active
                </Button>
                <Button 
                  variant={filterStatus === 'completed' ? 'secondary' : 'ghost'} 
                  size="sm" 
                  className="h-7 text-[10px] px-3 rounded-md"
                  onClick={() => setFilterStatus('completed')}
                >
                  Done
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Stats & Health */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard label="Active Projects" value="4" subValue="+1 this month" />
            <StatCard label="Total Hours" value="128" subValue="Last 30 days" />
            <StatCard label="Client Trust Score" value="98%" subValue="Based on activity" />
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="p-6 flex flex-col justify-center h-full">
                <p className="text-xs font-bold text-primary uppercase tracking-widest mb-2">Pulse Health</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                    <Activity className="h-6 w-6 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-xl font-bold">Healthy</p>
                    <p className="text-[10px] text-muted-foreground">All projects on track</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Project List */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  Active Projects
                  <Badge variant="secondary" className="rounded-full">{filteredProjects.length}</Badge>
                </h2>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1">
                  <ArrowUpDown className="h-3 w-3 text-muted-foreground" />
                  <select 
                    className="bg-transparent text-[10px] font-medium focus:outline-none cursor-pointer"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                  >
                    <option value="activity">Last Activity</option>
                    <option value="status">Status</option>
                    <option value="pulse">Pulse Health</option>
                  </select>
                </div>
              </div>

              <div className="grid gap-4">
                {filteredProjects.map((project) => (
                  <div key={project.id} onClick={() => setSelectedProjectId(project.id)} className="cursor-pointer">
                    <ProjectCard project={project} active={selectedProjectId === project.id} />
                  </div>
                ))}
              </div>

              {selectedProjectId && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-8 border-t border-white/5 space-y-8"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-display font-bold">Project Workspace</h2>
                    <Button variant="ghost" size="sm" onClick={() => setSelectedProjectId(null)}>Close</Button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-8">
                      <TaskManager projectId={selectedProjectId} />
                      <InvoicingSystem projectId={selectedProjectId} isFreelancer={true} />
                    </div>
                    <div className="space-y-8">
                      <ProjectInsights projectData={INITIAL_PROJECTS.find(p => p.id === selectedProjectId)} />
                      <ProjectChat projectId={selectedProjectId} currentUserId="freelancer-id" />
                      <Card className="border-white/5 bg-white/[0.02]">
                        <CardHeader>
                          <CardTitle className="text-lg">Project Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <Button variant="outline" className="w-full justify-start">
                            <Settings className="mr-2 h-4 w-4" />
                            Configure Pulse Triggers
                          </Button>
                          <Button variant="outline" className="w-full justify-start">
                            <Github className="mr-2 h-4 w-4" />
                            Manage Repository Link
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Activity Feed */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold">Live Activity</h2>
              <Card className="border-white/5 bg-white/[0.02]">
                <CardContent className="p-6 space-y-6">
                  {activities.map((activity) => (
                    <ActivityItem key={activity.id} activity={activity} />
                  ))}
                  <Button variant="ghost" className="w-full text-xs text-muted-foreground">
                    View Full History
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link 
      href="#" 
      className={cn(
        "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all",
        active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-white/5 hover:text-primary"
      )}
    >
      {icon}
      {label}
    </Link>
  )
}

function StatCard({ label, value, subValue }: { label: string, value: string, subValue: string }) {
  return (
    <Card className="border-white/5 bg-white/[0.02]">
      <CardContent className="p-6">
        <p className="text-sm text-muted-foreground mb-1">{label}</p>
        <p className="text-3xl font-display font-bold mb-1">{value}</p>
        <p className="text-xs text-emerald-500">{subValue}</p>
      </CardContent>
    </Card>
  )
}

import { PulseIndicator } from '@/components/pulse-indicator'

function ProjectCard({ project, active = false }: { project: any, active?: boolean }) {
  return (
    <Card className={cn(
      "border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group overflow-hidden",
      active && "border-primary/50 bg-primary/5"
    )}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="space-y-1">
            <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{project.name}</h3>
            <p className="text-sm text-muted-foreground">{project.client}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end">
              <PulseIndicator status={project.pulse} />
              <p className="text-[10px] text-muted-foreground mt-1">Last activity {project.lastActivity}</p>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span>{project.progress}%</span>
          </div>
          <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${project.progress}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={cn(
                "h-full rounded-full",
                project.progress === 100 ? "bg-emerald-500" : "bg-primary"
              )}
            />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div className="flex -space-x-2">
            {[1, 2].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-zinc-800 flex items-center justify-center text-[10px] font-bold">
                {i === 1 ? 'JD' : 'SC'}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="rounded-full text-xs h-8 text-muted-foreground hover:text-primary"
              onClick={() => {
                const url = `${window.location.origin}/portal/${project.id}`
                navigator.clipboard.writeText(url)
                alert('Magic Link copied to clipboard!')
              }}
            >
              <LinkIcon className="mr-2 h-3 w-3" />
              Copy Link
            </Button>
            <Button variant="outline" size="sm" className="rounded-full text-xs h-8" asChild>
              <Link href={`/portal/${project.id}`}>
                <ExternalLink className="mr-2 h-3 w-3" />
                Client Portal
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ActivityItem({ activity }: { activity: any }) {
  return (
    <div className="flex gap-4 relative pb-6 last:pb-0">
      <div className="absolute left-4 top-8 bottom-0 w-px bg-white/5 last:hidden" />
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center shrink-0 z-10",
        activity.type === 'commit' ? "bg-emerald-500/10 text-emerald-500" :
        activity.type === 'figma' ? "bg-purple-500/10 text-purple-500" :
        "bg-blue-500/10 text-blue-500"
      )}>
        {activity.type === 'commit' ? <Github className="h-4 w-4" /> : 
         activity.type === 'figma' ? <Activity className="h-4 w-4" /> : 
         <Clock className="h-4 w-4" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium">{activity.content}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{activity.project} • {activity.time}</p>
      </div>
    </div>
  )
}
