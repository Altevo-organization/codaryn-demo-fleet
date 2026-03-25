'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import { drivers, deliveries } from '@/lib/data'
import DriverCard from '@/components/ui/DriverCard'
import StatusBadge from '@/components/ui/StatusBadge'
import { Package, CheckCircle, Loader, AlertCircle, MapPin } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Map = dynamic(() => import('@/components/ui/FleetMap'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 bg-[#0F1115] flex items-center justify-center">
      <p className="text-[#555E6B]">Chargement de la carte...</p>
    </div>
  ),
})

export default function CartePage() {
  const [selectedDriverId, setSelectedDriverId] = useState<string | null>(null)

  const handleDriverClick = (driverId: string) => {
    setSelectedDriverId(prev => prev === driverId ? null : driverId)
  }

  const selectedDriver = drivers.find(d => d.id === selectedDriverId)
  const selectedDeliveries = selectedDriver
    ? deliveries.filter(d => d.driverId === selectedDriver.id)
    : []

  const allDeliveries = deliveries
  const totalLivres = allDeliveries.filter(d => d.status === 'Livré').length
  const totalEnCours = allDeliveries.filter(d => d.status === 'En cours').length
  const totalEchec = allDeliveries.filter(d => d.status === 'Échec').length

  const mapDeliveries = selectedDriverId
    ? deliveries.filter(d => d.driverId === selectedDriverId)
    : deliveries

  const mapDrivers = selectedDriverId
    ? drivers
    : drivers

  return (
    <div className="flex h-[calc(100vh-32px)]">
      {/* Map */}
      <div className="flex-1 relative min-h-0">
        <Map
          drivers={mapDrivers}
          deliveries={mapDeliveries}
          selectedDriverId={selectedDriverId}
          onDriverClick={handleDriverClick}
          height="100%"
        />

        {/* Map overlay badge */}
        <div className="absolute top-4 left-4 z-[1000] bg-[#0F1115]/90 backdrop-blur border border-white/[0.08] rounded-xl px-3 py-2">
          <p className="text-xs text-[#555E6B]">
            <span className="text-white font-semibold">{drivers.length}</span> chauffeurs •{' '}
            <span className="text-white font-semibold">{allDeliveries.length}</span> colis
          </p>
        </div>

        {selectedDriver && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-4 left-4 z-[1000] bg-[#0F1115]/90 backdrop-blur border border-white/[0.08] rounded-xl px-4 py-3"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white font-bold text-xs"
                style={{ backgroundColor: selectedDriver.color }}
              >
                {selectedDriver.initials}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{selectedDriver.name}</p>
                <p className="text-xs text-[#555E6B]">Sélectionné — cliquez à nouveau pour désélectionner</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Right panel */}
      <div className="w-96 shrink-0 bg-[#0B0B0C] border-l border-white/[0.06] flex flex-col overflow-hidden">
        {/* Stats row */}
        <div className="p-4 border-b border-white/[0.06] grid grid-cols-4 gap-2">
          {[
            { label: 'Total', value: allDeliveries.length, icon: Package, color: 'text-[#8A939E]' },
            { label: 'Livré', value: totalLivres, icon: CheckCircle, color: 'text-emerald-400' },
            { label: 'En cours', value: totalEnCours, icon: Loader, color: 'text-blue-400' },
            { label: 'Échec', value: totalEchec, icon: AlertCircle, color: 'text-red-400' },
          ].map(stat => (
            <div key={stat.label} className="bg-[#0F1115] rounded-xl p-2.5 text-center border border-white/[0.04]">
              <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-[9px] text-[#555E6B] mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Drivers section */}
        <div className="p-4 border-b border-white/[0.06]">
          <h2 className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider mb-3">
            Chauffeurs
          </h2>
          <div className="space-y-2">
            {drivers.map(driver => (
              <DriverCard
                key={driver.id}
                driver={driver}
                selected={selectedDriverId === driver.id}
                onClick={() => handleDriverClick(driver.id)}
              />
            ))}
          </div>
        </div>

        {/* Selected driver deliveries */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {selectedDriver ? (
              <motion.div
                key={selectedDriver.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="p-4"
              >
                <h2 className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider mb-3">
                  Livraisons de {selectedDriver.name.split(' ')[0]}
                </h2>
                <div className="space-y-2">
                  {selectedDeliveries.map(delivery => (
                    <div
                      key={delivery.id}
                      className="bg-[#0F1115] border border-white/[0.06] rounded-xl p-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs font-mono text-[#4F7CFF] mb-0.5">{delivery.trackingNumber}</p>
                          <p className="text-sm font-semibold text-white truncate">{delivery.recipientName}</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <MapPin className="w-3 h-3 text-[#555E6B] shrink-0" />
                            <p className="text-xs text-[#555E6B] truncate">{delivery.city}</p>
                          </div>
                        </div>
                        <StatusBadge status={delivery.status} size="sm" />
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-white/[0.04]">
                        <span className="text-[10px] text-[#555E6B]">Prévu {delivery.scheduledTime}</span>
                        {delivery.deliveredTime && (
                          <span className="text-[10px] text-emerald-400">Livré {delivery.deliveredTime}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="p-4 text-center py-12"
              >
                <MapPin className="w-8 h-8 text-[#2a2f3a] mx-auto mb-2" />
                <p className="text-sm text-[#555E6B]">Sélectionnez un chauffeur</p>
                <p className="text-xs text-[#3a3f4a] mt-1">pour voir ses livraisons</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
