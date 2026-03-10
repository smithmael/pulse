import { Project } from '@/types'

export const INITIAL_PROJECTS: Project[] = [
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
    client: 'EcoLife',
    status: 'completed',
    pulse: 'healthy',
    lastActivity: '2d ago',
    lastActivityTimestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
    progress: 100,
  }
]

export const PROJECT_HEALTH_DATA = {
  healthy: { color: 'text-emerald-500', bg: 'bg-emerald-500/10', label: 'Healthy' },
  warning: { color: 'text-amber-500', bg: 'bg-amber-500/10', label: 'At Risk' },
  critical: { color: 'text-red-500', bg: 'bg-red-500/10', label: 'Critical' },
}
