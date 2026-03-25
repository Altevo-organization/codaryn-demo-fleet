'use client'

import { useState } from 'react'
import Link from 'next/link'
import { deliveries, drivers } from '@/lib/data'
import StatusBadge from '@/components/ui/StatusBadge'
import { Search, Package, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import type { DeliveryStatus } from '@/lib/data'

const statusFilters: Array<{ label: string; value: DeliveryStatus | 'Tous' }> = [
  { label: 'Tous', value: 'Tous' },
  { label: 'Livré', value: 'Livré' },
  { label: 'En cours', value: 'En cours' },
  { label: 'En attente', value: 'En attente' },
  { label: 'Échec', value: 'Échec' },
]

export default function ColisPage() {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState<DeliveryStatus | 'Tous'>('Tous')

  const filtered = deliveries.filter(d => {
    const matchesSearch =
      d.trackingNumber.toLowerCase().includes(search.toLowerCase()) ||
      d.recipientName.toLowerCase().includes(search.toLowerCase()) ||
      d.city.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = activeFilter === 'Tous' || d.status === activeFilter
    return matchesSearch && matchesFilter
  })

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Colis</h1>
        <p className="text-[#555E6B] text-sm mt-1">
          {deliveries.length} colis en transit — 25 mars 2025
        </p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555E6B]" />
          <input
            type="text"
            placeholder="Rechercher par n° de suivi, destinataire, ville..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#0F1115] border border-white/[0.06] rounded-xl pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-[#555E6B] focus:outline-none focus:border-[#4F7CFF]/50 transition-colors"
          />
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {statusFilters.map(filter => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`
                px-3 py-2 rounded-lg text-xs font-medium transition-colors
                ${activeFilter === filter.value
                  ? 'bg-[#4F7CFF] text-white'
                  : 'bg-[#0F1115] border border-white/[0.06] text-[#8A939E] hover:text-white hover:border-white/[0.12]'
                }
              `}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#0F1115] border border-white/[0.06] rounded-2xl overflow-hidden"
      >
        {/* Table header */}
        <div className="grid grid-cols-[1fr_1fr_120px_120px_100px_80px] gap-4 px-5 py-3 border-b border-white/[0.06] bg-white/[0.02]">
          <p className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider">N° Suivi</p>
          <p className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider">Destinataire</p>
          <p className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider">Ville</p>
          <p className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider">Chauffeur</p>
          <p className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider">Prévu</p>
          <p className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider">Statut</p>
        </div>

        {filtered.length === 0 ? (
          <div className="py-16 text-center">
            <Package className="w-8 h-8 text-[#2a2f3a] mx-auto mb-2" />
            <p className="text-[#555E6B] text-sm">Aucun colis trouvé</p>
          </div>
        ) : (
          <div className="divide-y divide-white/[0.03]">
            {filtered.map((delivery, i) => {
              const driver = drivers.find(d => d.id === delivery.driverId)
              return (
                <Link key={delivery.id} href={`/colis/${delivery.id}`}>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.03 }}
                    className="grid grid-cols-[1fr_1fr_120px_120px_100px_80px] gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors group items-center"
                  >
                    <p className="text-xs font-mono text-[#4F7CFF] group-hover:text-[#7fa3ff] transition-colors">
                      {delivery.trackingNumber}
                    </p>
                    <div>
                      <p className="text-sm font-medium text-white truncate">{delivery.recipientName}</p>
                      <p className="text-xs text-[#555E6B] truncate">{delivery.recipientAddress}</p>
                    </div>
                    <p className="text-sm text-[#8A939E] truncate">{delivery.city}</p>
                    <div className="flex items-center gap-2">
                      {driver && (
                        <>
                          <div
                            className="w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-[10px] shrink-0"
                            style={{ backgroundColor: driver.color }}
                          >
                            {driver.initials}
                          </div>
                          <span className="text-xs text-[#8A939E] truncate">{driver.name.split(' ')[0]}</span>
                        </>
                      )}
                    </div>
                    <p className="text-sm text-[#8A939E]">{delivery.scheduledTime}</p>
                    <div className="flex items-center justify-between">
                      <StatusBadge status={delivery.status} size="sm" />
                      <ChevronRight className="w-3.5 h-3.5 text-[#3a3f4a] group-hover:text-[#4F7CFF] transition-colors" />
                    </div>
                  </motion.div>
                </Link>
              )
            })}
          </div>
        )}
      </motion.div>

      <p className="text-xs text-[#3a3f4a] mt-3 text-right">
        {filtered.length} résultat{filtered.length !== 1 ? 's' : ''}
      </p>
    </div>
  )
}
