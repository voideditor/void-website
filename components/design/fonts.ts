import { Inter, Inter_Tight, Instrument_Sans, JetBrains_Mono, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google'

// Option A: Inter Tight + Inter. Option B: Instrument Sans. Option C: IBM Plex. Mono labels: JetBrains Mono.
export const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
export const interTight = Inter_Tight({ subsets: ['latin'], variable: '--font-inter-tight', display: 'swap' })
export const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' })
export const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains', display: 'swap' })
export const plexSans = IBM_Plex_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-plex', display: 'swap' })
export const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex-mono', display: 'swap' })
