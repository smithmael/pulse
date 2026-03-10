import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Project {
  id: string
  name: string
  client: string
  status: string
  pulse: string
  lastActivity: string
  lastActivityTimestamp: number
  progress: number
}

interface ActivityLog {
  id: string
  type: string
  content: string
  time: string
  project: string
}

interface PulseState {
  // Project State
  selectedProjectId: string | null
  searchQuery: string
  sortBy: 'status' | 'pulse' | 'activity'
  filterStatus: 'all' | 'active' | 'completed'
  
  // Activity State
  activities: ActivityLog[]
  
  // Actions
  setSelectedProjectId: (id: string | null) => void
  setSearchQuery: (query: string) => void
  setSortBy: (sort: 'status' | 'pulse' | 'activity') => void
  setFilterStatus: (status: 'all' | 'active' | 'completed') => void
  setActivities: (activities: ActivityLog[] | ((prev: ActivityLog[]) => ActivityLog[])) => void
  addActivity: (activity: ActivityLog) => void
}

export const usePulseStore = create<PulseState>()(
  persist(
    (set) => ({
      selectedProjectId: null,
      searchQuery: '',
      sortBy: 'activity',
      filterStatus: 'all',
      activities: [],

      setSelectedProjectId: (id) => set({ selectedProjectId: id }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSortBy: (sort) => set({ sortBy: sort }),
      setFilterStatus: (status) => set({ filterStatus: status }),
      setActivities: (activities) => 
        set((state) => ({ 
          activities: typeof activities === 'function' ? activities(state.activities) : activities 
        })),
      addActivity: (activity) => 
        set((state) => ({ 
          activities: [activity, ...state.activities].slice(0, 10) 
        })),
    }),
    {
      name: 'pulse-storage',
      partialize: (state) => ({ 
        sortBy: state.sortBy, 
        filterStatus: state.filterStatus 
      }),
    }
  )
)
