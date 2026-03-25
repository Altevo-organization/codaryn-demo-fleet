'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Map, Truck, Package } from 'lucide-react'
import { company } from '@/lib/data'
import { motion } from 'framer-motion'

const navItems = [
  { href: '/carte', label: 'Carte', icon: Map },
  { href: '/tournees', label: 'Tournées', icon: Truck },
  { href: '/colis', label: 'Colis', icon: Package },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[220px] shrink-0 bg-[#0B0B0C] border-r border-white/[0.06] flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/[0.06]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#4F7CFF] flex items-center justify-center shrink-0">
            <Truck className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white leading-tight">{company.name}</p>
            <p className="text-[10px] text-[#555E6B] leading-tight">{company.tagline}</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link key={href} href={href}>
              <motion.div
                whileHover={{ x: 2 }}
                transition={{ duration: 0.15 }}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-[#4F7CFF]/15 text-[#4F7CFF]'
                    : 'text-[#8A939E] hover:bg-white/[0.04] hover:text-white'
                  }
                `}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {label}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#4F7CFF]" />
                )}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Bottom info */}
      <div className="px-4 py-4 border-t border-white/[0.06]">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs text-[#555E6B]">Temps réel actif</span>
        </div>
        <p className="text-[10px] text-[#3a3f4a] mt-1">25 mars 2025 — 10:42</p>
      </div>
    </aside>
  )
}
