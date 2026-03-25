'use client'

import { DeliveryStatus, DriverStatus, Tour } from '@/lib/data'

type Status = DeliveryStatus | DriverStatus | Tour['status']

const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
  'Livré': { bg: 'bg-emerald-500/10', text: 'text-emerald-400', dot: 'bg-emerald-500' },
  'En cours': { bg: 'bg-blue-500/10', text: 'text-blue-400', dot: 'bg-blue-500' },
  'En attente': { bg: 'bg-amber-500/10', text: 'text-amber-400', dot: 'bg-amber-500' },
  'Échec': { bg: 'bg-red-500/10', text: 'text-red-400', dot: 'bg-red-500' },
  'En tournée': { bg: 'bg-blue-500/10', text: 'text-blue-400', dot: 'bg-blue-500' },
  'Disponible': { bg: 'bg-emerald-500/10', text: 'text-emerald-400', dot: 'bg-emerald-500' },
  'Hors service': { bg: 'bg-slate-500/10', text: 'text-slate-400', dot: 'bg-slate-500' },
  'Planifiée': { bg: 'bg-purple-500/10', text: 'text-purple-400', dot: 'bg-purple-500' },
  'Terminée': { bg: 'bg-emerald-500/10', text: 'text-emerald-400', dot: 'bg-emerald-500' },
}

interface StatusBadgeProps {
  status: Status
  size?: 'sm' | 'md'
  showDot?: boolean
}

export default function StatusBadge({ status, size = 'md', showDot = true }: StatusBadgeProps) {
  const config = statusConfig[status] ?? { bg: 'bg-slate-500/10', text: 'text-slate-400', dot: 'bg-slate-500' }

  return (
    <span className={`
      inline-flex items-center gap-1.5 rounded-full font-medium
      ${config.bg} ${config.text}
      ${size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'}
    `}>
      {showDot && <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${config.dot}`} />}
      {status}
    </span>
  )
}
