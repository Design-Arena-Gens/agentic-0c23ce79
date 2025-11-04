import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Valorant Players from CS:GO',
  description: 'Valorant esports players who competed in tier 1 CS competitions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
