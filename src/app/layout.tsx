import './globals.css'
import type { Metadata } from 'next'
import { Inter, Orbitron } from 'next/font/google'
import { ThemeProvider } from '@/components/ThemeProvider'
import type { ReactNode } from 'react'

const inter = Inter({ subsets: ['latin'] })
const orbitron = Orbitron({ subsets: ['latin'], variable: '--font-orbitron' })

export const metadata: Metadata = {
  title: 'Zaid Ashaq - Full Stack Developer & Digital Creator',
  description: 'Professional portfolio showcasing the work of Zaid Ashaq, a Full Stack Developer with 2+ years of experience in modern web technologies.',
  keywords: ['Full Stack Developer', 'Web Developer', 'React', 'Node.js', 'Portfolio', 'Zaid Ashaq'],
  authors: [{ name: 'Zaid Ashaq' }],
  openGraph: {
    title: 'Zaid Ashaq - Full Stack Developer & Digital Creator',
    description: 'Professional portfolio showcasing innovative web development projects',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} ${orbitron.variable}`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
