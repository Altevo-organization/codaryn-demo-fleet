'use client'

import { useParams, useRouter } from 'next/navigation'
import dynamic from 'next/dynamic'
import { tours, drivers, deliveries } from '@/lib/data'
import StatusBadge from '@/components/ui/StatusBadge'
import { ArrowLeft, Clock, MapPin, Package, Truck, Phone } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const Map = dynamic(() => import('@/components/ui/FleetMap'), {
  ssr: false,
  loading: () => (
    <div className="bg-[#0F1115] flex items-center justify-center" style={{ height: 300 }}>
      <p className="text-[#555E6B] text-sm">Chargement de la carte...</p>
    </div>
  ),
})

export default function TourneeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const tourId = params.id as string

  const tour = tours.find(t => t.id === tourId)
  if (!tour) {
    return (
      <div className="p-6 text-center">
        <p className="text-[#555E6B]">Tournée introuvable</p>
        <button onClick={() => router.back()} className="mt-4 text-[#4F7CFF] text-sm hover:underline">
          Retour
        </button>
      </div>
    )
  }

  const driver = drivers.find(d => d.id === tour.driverId)
  const tourDeliveries = deliveries
    .filter(d => d.tourId === tourId)
    .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime))

  const delivered = tourDeliveries.filter(d => d.status === 'Livré').length
  const enCours = tourDeliveries.filter(d => d.status === 'En cours').length
  const enAttente = tourDeliveries.filter(d => d.status === 'En attente').length
  const echec = tourDeliveries.filter(d => d.status === 'Échec').length
  const total = tourDeliveries.length

  // Map data — only this tour's driver
  const mapDriver = driver ? [driver] : []

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Back */}
      <Link href="/tournees" className="inline-flex items-center gap-2 text-sm text-[#555E6B] hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Toutes les tournées
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl font-bold text-white">{tour.name}</h1>
            <p className="text-[#555E6B] text-sm mt-1">{tour.date}</p>
          </div>
          <StatusBadge status={tour.status} />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Driver card */}
          {driver && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-5"
            >
              <h2 className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider mb-4">Chauffeur</h2>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-base shrink-0"
                  style={{ backgroundColor: driver.color }}
                >
                  {driver.initials}
                </div>
                <div>
                  <p className="text-base font-semibold text-white">{driver.name}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Phone className="w-3.5 h-3.5 text-[#555E6B]" />
                    <p className="text-sm text-[#555E6B]">{driver.phone}</p>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Truck className="w-3.5 h-3.5 text-[#555E6B]" />
                    <p className="text-sm text-[#555E6B]">{driver.vehicle}</p>
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <StatusBadge status={driver.status} />
                </div>
              </div>

              {/* Tour meta */}
              <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-white/[0.06]">
                <div>
                  <p className="text-xs text-[#555E6B] mb-1">Départ</p>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#4F7CFF]" />
                    <p className="text-sm font-semibold text-white">{tour.startTime}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-[#555E6B] mb-1">Fin estimée</p>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <p className="text-sm font-semibold text-white">{tour.estimatedEnd}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-[#555E6B] mb-1">Distance</p>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    <p className="text-sm font-semibold text-white">{tour.distanceKm} km</p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-4 gap-3"
          >
            {[
              { label: 'Total', value: total, color: 'text-white' },
              { label: 'Livrés', value: delivered, color: 'text-emerald-400' },
              { label: 'En cours', value: enCours, color: 'text-blue-400' },
              { label: 'Échec', value: echec, color: 'text-red-400' },
            ].map(s => (
              <div key={s.label} className="bg-[#0F1115] border border-white/[0.06] rounded-xl p-3 text-center">
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                <p className="text-xs text-[#555E6B] mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Deliveries list */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-[#0F1115] border border-white/[0.06] rounded-2xl overflow-hidden"
          >
            <div className="px-5 py-4 border-b border-white/[0.06]">
              <h2 className="text-sm font-semibold text-white flex items-center gap-2">
                <Package className="w-4 h-4 text-[#4F7CFF]" />
                Livraisons ({total})
              </h2>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {tourDeliveries.map((delivery, i) => (
                <Link key={delivery.id} href={`/colis/${delivery.id}`}>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 + i * 0.04 }}
                    className="flex items-center gap-4 px-5 py-3.5 hover:bg-white/[0.02] transition-colors group"
                  >
                    <div className="shrink-0 w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center">
                      <span className="text-xs font-semibold text-[#555E6B]">{i + 1}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-mono text-[#4F7CFF]">{delivery.trackingNumber}</p>
                      <p className="text-sm font-semibold text-white truncate">{delivery.recipientName}</p>
                      <p className="text-xs text-[#555E6B] truncate">{delivery.recipientAddress}, {delivery.city}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-xs text-[#555E6B] mb-1">{delivery.scheduledTime}</p>
                      <StatusBadge status={delivery.status} size="sm" />
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: small map */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#0F1115] border border-white/[0.06] rounded-2xl overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-white/[0.06]">
              <h2 className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider">Carte de la tournée</h2>
            </div>
            <Map
              drivers={mapDriver}
              deliveries={tourDeliveries}
              selectedDriverId={driver?.id ?? null}
              onDriverClick={() => {}}
              height="300px"
              zoom={13}
            />
          </motion.div>

          {/* Quick summary */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-4"
          >
            <h2 className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider mb-3">Résumé</h2>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-[#555E6B]">Progression</span>
                <span className="text-white font-semibold">{Math.round(total > 0 ? (delivered / total) * 100 : 0)}%</span>
              </div>
              <div className="h-1.5 bg-white/[0.05] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#4F7CFF] transition-all"
                  style={{ width: `${total > 0 ? (delivered / total) * 100 : 0}%` }}
                />
              </div>
              {enAttente > 0 && (
                <p className="text-xs text-amber-400 mt-2">{enAttente} colis en attente de livraison</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
