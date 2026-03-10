'use client'

import { useState, useEffect } from 'react'
import { motion } from 'motion/react'
import { 
  Activity, 
  Users, 
  LayoutDashboard, 
  Settings, 
  LogOut,
  Search,
  ExternalLink,
  Clock,
  CheckCircle2
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { getSupabase, isSupabaseConfigured } from '@/lib/supabase'
import { DashboardSkeleton } from '@/components/dashboard-skeleton'
import { AlertCircle } from 'lucide-react'

// Mock Data for Demo
const MOCK_PROJECTS = [
  {
    id: '1',
    name: 'E-commerce Redesign',
    client: 'Stellar Shop',
    status: 'active',
    pulse: 'healthy',
    lastActivity: '12m ago',
    progress: 75,
  },
  {
    id: '2',
    name: 'Mobile App API',
    client: 'FinTech Pro',
    status: 'active',
    pulse: 'warning',
    lastActivity: '4h ago',
    progress: 40,
  }
]

export default function ClientDashboardPage() {
  const [projects, setProjects] = useState<any[]>([])
  const isConfigured = isSupabaseConfigured()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const supabase = getSupabase()
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .order('created_at', { ascending: false })
        
        if (error) throw error
        if (data && data.length > 0) {
          setProjects(data)
        } else {
          // Fallback to mock data if no real data exists
          setProjects(MOCK_PROJECTS)
        }
      } catch (error: any) {
        console.error('Error fetching projects:', error)
        setProjects(MOCK_PROJECTS)
      } finally {
        setIsLoading(false)
      }
    }
    fetchProjects()
  }, [])

  if (isLoading) return <DashboardSkeleton />

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 hidden lg:flex flex-col p-6 space-y-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
            <Activity className="h-5 w-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight uppercase">Pulse Client</span>
        </Link>

        <nav className="flex-1 space-y-2">
          <NavItem icon={<LayoutDashboard className="h-4 w-4" />} label="Overview" active />
          <NavItem icon={<Users className="h-4 w-4" />} label="Freelancers" />
          <NavItem icon={<Settings className="h-4 w-4" />} label="Settings" />
        </nav>

        <div className="pt-6 border-t border-white/5">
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
            />
          </div>
        </header>

        <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          <div>
            <h1 className="text-3xl font-display font-bold">Client Dashboard</h1>
            <p className="text-muted-foreground">Monitor your active collaborations and project health.</p>
          </div>

          {!isConfigured && (
            <div className="p-6 rounded-2xl border border-amber-500/20 bg-amber-500/5 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                <AlertCircle className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-amber-500">Supabase Configuration Required</p>
                <p className="text-sm text-muted-foreground">Please set your Supabase environment variables to see real project data. You can still view the demo portal from the home page.</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard label="Active Collaborations" value={projects.length.toString()} subValue="All healthy" />
            <StatCard label="Total Milestones" value="24" subValue="Across all projects" />
            <StatCard label="Pending Invoices" value="2" subValue="$2,500.00 total" />
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-bold">Your Projects</h2>
            <div className="grid gap-4">
              {projects.map((project) => (
                <Card key={project.id} className="border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-all group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div className="space-y-1">
                        <h3 className="font-bold text-lg group-hover:text-emerald-500 transition-colors">{project.name}</h3>
                        <p className="text-sm text-muted-foreground">Freelancer: John Doe</p>
                      </div>
                      <Badge variant="secondary" className="rounded-full">
                        {project.status}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>Progress</span>
                          <span>75%</span>
                        </div>
                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 w-[75%]" />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                          <Clock className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-xs font-bold">Last Update</p>
                          <p className="text-[10px] text-muted-foreground">12 minutes ago</p>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <Button variant="outline" size="sm" className="rounded-full" asChild>
                          <Link href={`/portal/${project.id}`}>
                            <ExternalLink className="mr-2 h-3 w-3" />
                            View Portal
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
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
        active ? "bg-emerald-500 text-white" : "text-muted-foreground hover:bg-white/5 hover:text-emerald-500"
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

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ')
}
