'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import { PROJECT_HEALTH_DATA } from '@/constants'
import { Project } from '@/types'

interface PulseIndicatorProps {
  status: Project['pulse']
  className?: string
}

export function PulseIndicator({ status, className }: PulseIndicatorProps) {
  const config = PROJECT_HEALTH_DATA[status] || { color: 'text-zinc-500', bg: 'bg-zinc-500', label: 'Inactive' }
  const bgClass = config.bg.split(' ')[0].replace('/10', '') // Extract base color class

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="relative flex h-2 w-2">
        {status !== 'critical' && status !== 'healthy' && status !== 'warning' ? null : (
          <span className={cn(
            "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
            bgClass
          )} />
        )}
        <span className={cn(
          "relative inline-flex rounded-full h-2 w-2",
          bgClass
        )} />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        {config.label}
      </span>
    </div>
  )
}
