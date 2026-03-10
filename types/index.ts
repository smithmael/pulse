export type TaskStatus = 'Open' | 'In Progress' | 'Blocked' | 'Review' | 'Done'
export type TaskPriority = 'Low' | 'Medium' | 'High'

export interface Comment {
  id: string
  text: string
  user: string
  created_at: string
}

export interface Task {
  id: string
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  project_id: string
  comments?: Comment[]
  created_at?: string
}

export interface Project {
  id: string
  name: string
  client: string
  status: 'active' | 'completed' | 'on-hold'
  pulse: 'healthy' | 'warning' | 'critical'
  progress: number
  lastActivity: string
  lastActivityTimestamp?: number
  description?: string
  created_at?: string
}

export interface ActivityLog {
  id: string
  project_id?: string
  project?: string
  type: 'milestone' | 'task_update' | 'payment' | 'chat' | 'commit' | 'figma' | 'manual'
  content: string
  time?: string
  created_at?: string
}

export interface Invoice {
  id: string
  project_id: string
  amount: number
  status: 'pending' | 'paid' | 'overdue'
  due_date: string
  created_at: string
}
