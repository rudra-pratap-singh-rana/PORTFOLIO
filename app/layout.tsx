import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

/**
 * Typography Setup
 * Reference: IMPLEMENTATION_PLAN.md - Typography section
 * 
 * - Inter: Primary sans-serif for headings and body
 * - JetBrains Mono: Monospace for labels, code, and technical content
 */
const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Rudra Pratap Singh Rana | AI/ML Engineer',
    template: '%s | Rudra Rana',
  },
  description: 'B.Tech Computer Science student passionate about AI/ML, building innovative solutions with a focus on Computer Vision, Deep Learning, and scalable AI systems.',
  keywords: [
    'AI Engineer',
    'Machine Learning',
    'Computer Vision',
    'Python Developer',
    'Deep Learning',
    'YOLOv8',
    'TensorFlow',
    'Portfolio',
  ],
  authors: [{ name: 'Rudra Pratap Singh Rana' }],
  creator: 'Rudra Pratap Singh Rana',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Rudra Pratap Singh Rana | AI/ML Engineer',
    description: 'B.Tech CS student passionate about AI/ML and building innovative solutions.',
    siteName: 'Rudra Rana Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rudra Pratap Singh Rana | AI/ML Engineer',
    description: 'B.Tech CS student passionate about AI/ML and building innovative solutions.',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased min-h-screen bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
