'use client'

import Link from 'next/link'
import { tours, drivers, deliveries } from '@/lib/data'
import StatusBadge from '@/components/ui/StatusBadge'
import { Clock, MapPin, Package, Truck, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function TourneesPage() {
  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Tournées</h1>
        <p className="text-[#555E6B] text-sm mt-1">
          {tours.length} tournées planifiées — 25 mars 2025
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'En cours', value: tours.filter(t => t.status === 'En cours').length, color: 'text-blue-400' },
          { label: 'Planifiées', value: tours.filter(t => t.status === 'Planifiée').length, color: 'text-purple-400' },
          { label: 'Terminées', value: tours.filter(t => t.status === 'Terminée').length, color: 'text-emerald-400' },
        ].map(stat => (
          <div key={stat.label} className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-4">
            <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-[#555E6B] mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tour cards */}
      <div className="grid gap-4">
        {tours.map((tour, index) => {
          const driver = drivers.find(d => d.id === tour.driverId)
          const tourDeliveries = deliveries.filter(d => d.tourId === tour.id)
          const delivered = tourDeliveries.filter(d => d.status === 'Livré').length
          const enCours = tourDeliveries.filter(d => d.status === 'En cours').length
          const echec = tourDeliveries.filter(d => d.status === 'Échec').length
          const total = tourDeliveries.length
          const progress = total > 0 ? (delivered / total) * 100 : 0

          return (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >
              <Link href={`/tournees/${tour.id}`}>
                <div className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-5 hover:border-white/[0.14] hover:bg-[#0F1115]/80 transition-all group">
                  <div className="flex items-start justify-between gap-4">
                    {/* Left: main info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-3">
                        <h2 className="text-base font-semibold text-white">{tour.name}</h2>
                        <StatusBadge status={tour.status} />
                      </div>

                      {/* Driver */}
                      {driver && (
                        <div className="flex items-center gap-2 mb-3">
                          <div
                            className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs shrink-0"
                            style={{ backgroundColor: driver.color }}
                          >
                            {driver.initials}
                          </div>
                          <div>
                            <p className="text-sm text-white">{driver.name}</p>
                            <p className="text-xs text-[#555E6B]">{driver.vehicle}</p>
                          </div>
                        </div>
                      )}

                      {/* Meta */}
                      <div className="flex flex-wrap items-center gap-4 text-xs text-[#555E6B]">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {tour.startTime} → {tour.estimatedEnd}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {tour.distanceKm} km
                        </span>
                        <span className="flex items-center gap-1">
                          <Package className="w-3.5 h-3.5" />
                          {total} colis
                        </span>
                      </div>
                    </div>

                    {/* Right: progress */}
                    <div className="shrink-0 text-right">
                      <p className="text-2xl font-bold text-white">{delivered}/{total}</p>
                      <p className="text-xs text-[#555E6B] mb-3">livrés</p>
                      <ChevronRight className="w-4 h-4 text-[#3a3f4a] group-hover:text-[#4F7CFF] transition-colors ml-auto" />
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-[#555E6B]">Progression</span>
                      <span className="text-xs text-[#8A939E]">{Math.round(progress)}%</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.6, delay: index * 0.08 + 0.2 }}
                        className="h-full rounded-full bg-[#4F7CFF]"
                      />
                    </div>
                    {/* Sub-status pills */}
                    <div className="flex gap-2 mt-2">
                      {enCours > 0 && (
                        <span className="text-[10px] text-blue-400 bg-blue-400/10 px-1.5 py-0.5 rounded-full">
                          {enCours} en cours
                        </span>
                      )}
                      {echec > 0 && (
                        <span className="text-[10px] text-red-400 bg-red-400/10 px-1.5 py-0.5 rounded-full">
                          {echec} échec
                        </span>
                      )}
                      {(total - delivered - enCours - echec) > 0 && (
                        <span className="text-[10px] text-amber-400 bg-amber-400/10 px-1.5 py-0.5 rounded-full">
                          {total - delivered - enCours - echec} en attente
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
