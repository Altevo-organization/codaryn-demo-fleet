'use client'

import Sidebar from './Sidebar'

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#0B0B0C] overflow-hidden">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        <main className="flex-1 overflow-auto">
          {children}
        </main>
        <footer className="shrink-0 border-t border-white/[0.04] px-6 py-2 text-center text-xs text-[#555E6B]">
          Démo — Codaryn Software Studio
        </footer>
      </div>
    </div>
  )
}
