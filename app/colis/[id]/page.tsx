'use client'

import { useParams, useRouter } from 'next/navigation'
import { deliveries, drivers } from '@/lib/data'
import StatusBadge from '@/components/ui/StatusBadge'
import { ArrowLeft, User, MapPin, Weight, Truck, MessageSquare, Clock, CheckCircle, AlertCircle, XCircle, Package } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const statusIcons: Record<string, React.ReactNode> = {
  'Livré avec succès': <CheckCircle className="w-4 h-4 text-emerald-400" />,
  'Colis pris en charge': <Package className="w-4 h-4 text-[#4F7CFF]" />,
  'En route': <Truck className="w-4 h-4 text-blue-400" />,
  'Chauffeur en route': <Truck className="w-4 h-4 text-blue-400" />,
  'Tentative': <XCircle className="w-4 h-4 text-red-400" />,
  'Avis de passage': <AlertCircle className="w-4 h-4 text-amber-400" />,
}

function getTimelineIcon(event: string) {
  for (const [key, icon] of Object.entries(statusIcons)) {
    if (event.toLowerCase().includes(key.toLowerCase())) return icon
  }
  return <Clock className="w-4 h-4 text-[#555E6B]" />
}

export default function ColisDetailPage() {
  const params = useParams()
  const router = useRouter()
  const colisId = params.id as string

  const delivery = deliveries.find(d => d.id === colisId)
  if (!delivery) {
    return (
      <div className="p-6 text-center">
        <p className="text-[#555E6B]">Colis introuvable</p>
        <button onClick={() => router.back()} className="mt-4 text-[#4F7CFF] text-sm hover:underline">
          Retour
        </button>
      </div>
    )
  }

  const driver = drivers.find(d => d.id === delivery.driverId)
  const isLast = (index: number) => index === delivery.timeline.length - 1

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Back */}
      <Link href="/colis" className="inline-flex items-center gap-2 text-sm text-[#555E6B] hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Tous les colis
      </Link>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between gap-4 mb-8 flex-wrap"
      >
        <div>
          <p className="text-xs font-mono text-[#4F7CFF] mb-1 tracking-wider">{delivery.trackingNumber}</p>
          <h1 className="text-2xl font-bold text-white">{delivery.recipientName}</h1>
          <p className="text-[#555E6B] text-sm mt-1 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            {delivery.recipientAddress}, {delivery.city}
          </p>
        </div>
        <StatusBadge status={delivery.status} />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Package info */}
        <div className="space-y-4">
          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-5"
          >
            <h2 className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider mb-4">Informations colis</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-[#555E6B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#555E6B]">Destinataire</p>
                  <p className="text-sm font-semibold text-white">{delivery.recipientName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#555E6B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#555E6B]">Adresse de livraison</p>
                  <p className="text-sm font-semibold text-white">{delivery.recipientAddress}</p>
                  <p className="text-xs text-[#8A939E]">{delivery.city}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Weight className="w-4 h-4 text-[#555E6B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#555E6B]">Poids</p>
                  <p className="text-sm font-semibold text-white">{delivery.weight}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#555E6B] mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-[#555E6B]">Créneau prévu</p>
                  <p className="text-sm font-semibold text-white">{delivery.scheduledTime}</p>
                  {delivery.deliveredTime && (
                    <p className="text-xs text-emerald-400">Livré à {delivery.deliveredTime}</p>
                  )}
                </div>
              </div>

              {delivery.instructions && (
                <div className="flex items-start gap-3">
                  <MessageSquare className="w-4 h-4 text-[#555E6B] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#555E6B]">Instructions</p>
                    <p className="text-sm text-[#8A939E]">{delivery.instructions}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Driver card */}
          {driver && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-5"
            >
              <h2 className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider mb-4">Chauffeur assigné</h2>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                  style={{ backgroundColor: driver.color }}
                >
                  {driver.initials}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">{driver.name}</p>
                  <p className="text-xs text-[#555E6B]">{driver.phone}</p>
                  <p className="text-xs text-[#555E6B]">{driver.vehicle}</p>
                </div>
                <StatusBadge status={driver.status} size="sm" />
              </div>
            </motion.div>
          )}
        </div>

        {/* Right: Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-[#0F1115] border border-white/[0.06] rounded-2xl p-5"
        >
          <h2 className="text-xs font-semibold text-[#555E6B] uppercase tracking-wider mb-5">Suivi du colis</h2>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[19px] top-4 bottom-4 w-px bg-white/[0.06]" />

            <div className="space-y-6">
              {delivery.timeline.map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  className="flex gap-4 relative"
                >
                  {/* Icon */}
                  <div className={`
                    w-10 h-10 rounded-xl shrink-0 flex items-center justify-center z-10
                    ${isLast(i)
                      ? 'bg-[#4F7CFF]/15 border border-[#4F7CFF]/30'
                      : 'bg-[#0B0B0C] border border-white/[0.08]'
                    }
                  `}>
                    {getTimelineIcon(event.event)}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className={`text-sm font-semibold ${isLast(i) ? 'text-white' : 'text-[#8A939E]'}`}>
                        {event.event}
                      </p>
                      <span className="text-xs text-[#555E6B] shrink-0">{event.time}</span>
                    </div>
                    <p className="text-xs text-[#555E6B] mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      {event.location}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Pending indicator if not delivered/failed */}
              {delivery.status === 'En attente' && (
                <div className="flex gap-4 relative">
                  <div className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center bg-amber-500/10 border border-amber-500/20">
                    <Clock className="w-4 h-4 text-amber-400" />
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="text-sm text-amber-400 font-medium">En attente de livraison</p>
                    <p className="text-xs text-[#555E6B] mt-0.5">Prévu à {delivery.scheduledTime}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
