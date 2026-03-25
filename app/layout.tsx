import type { Metadata } from 'next'
import './globals.css'
import AppShell from '@/components/layout/AppShell'

export const metadata: Metadata = {
  title: 'TransRapide — Suivi de Flotte',
  description: 'Plateforme de suivi de flotte et livraisons en temps réel — Demo Codaryn',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <body className="bg-[#0B0B0C] text-white overflow-hidden">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
