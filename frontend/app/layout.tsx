import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans, IBM_Plex_Mono, Fira_Code } from 'next/font/google'
import './globals.css'
import { ParticleCanvas } from '@/components/particle-canvas'

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono',
})

const firaCode = Fira_Code({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-code',
})

export const metadata: Metadata = {
  title: 'BobSync — Sync IBM Bob Shell Context Across All Devices',
  description: 'BobSync encrypts and syncs IBM Bob Shell checkpoints to private GitHub Gists. Never lose your AI assistant\'s memory when switching devices. Free, open source, 2 commands.',
  keywords: 'IBM Bob, Bob Shell, AI sync, checkpoint sync, GitHub Gist, developer tool, IBM Bob Hackathon',
  openGraph: {
    title: 'BobSync — Never Lose Your IBM Bob Context',
    description: 'Secure, encrypted synchronization for IBM Bob Shell sessions. Push. Pull. Resume anywhere.',
    type: 'website',
    url: 'https://github.com/mustafazuberi/ibm-hackaton-bob-sync',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BobSync — Never Lose Your IBM Bob Context',
    description: 'Secure, encrypted synchronization for IBM Bob Shell sessions. Push. Pull. Resume anywhere.',
  },
}

export const viewport: Viewport = {
  themeColor: '#0C0C0C',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${ibmPlexSans.variable} ${ibmPlexMono.variable} ${firaCode.variable} bg-background`}>
      <body className="font-sans antialiased">
        <ParticleCanvas />
        {children}
      </body>
    </html>
  )
}
