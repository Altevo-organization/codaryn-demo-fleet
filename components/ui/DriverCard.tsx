'use client'

import { Driver, deliveries } from '@/lib/data'
import StatusBadge from './StatusBadge'
import { Phone, Truck } from 'lucide-react'
import { motion } from 'framer-motion'

interface DriverCardProps {
  driver: Driver
  selected: boolean
  onClick: () => void
}

export default function DriverCard({ driver, selected, onClick }: DriverCardProps) {
  const driverDeliveries = deliveries.filter(d => d.driverId === driver.id)
  const delivered = driverDeliveries.filter(d => d.status === 'Livré').length
  const total = driverDeliveries.length

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`
        cursor-pointer rounded-xl border p-4 transition-all
        ${selected
          ? 'bg-[#4F7CFF]/10 border-[#4F7CFF]/40'
          : 'bg-[#0F1115] border-white/[0.06] hover:border-white/[0.12]'
        }
      `}
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
          style={{ backgroundColor: driver.color }}
        >
          {driver.initials}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-semibold text-white truncate">{driver.name}</p>
            <StatusBadge status={driver.status} size="sm" />
          </div>

          <div className="flex items-center gap-1 mt-1">
            <Phone className="w-3 h-3 text-[#555E6B]" />
            <p className="text-xs text-[#555E6B]">{driver.phone}</p>
          </div>

          <div className="flex items-center gap-1 mt-0.5">
            <Truck className="w-3 h-3 text-[#555E6B]" />
            <p className="text-xs text-[#555E6B] truncate">{driver.vehicle}</p>
          </div>

          {total > 0 && (
            <div className="mt-2.5">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-[#555E6B]">Livraisons</span>
                <span className="text-[10px] text-[#8A939E]">{delivered}/{total}</span>
              </div>
              <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${total > 0 ? (delivered / total) * 100 : 0}%`,
                    backgroundColor: driver.color,
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
