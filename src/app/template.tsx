'use client'

import { m } from 'framer-motion'
import { useEffect, type ReactNode } from 'react'

// Re-mounts on every navigation → a subtle 3D page entrance.
export default function Template({ children }: { children: ReactNode }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  return (
    <div className="[perspective:2000px]">
      <m.div
        // No opacity:0 here — server-rendered content must stay visible to crawlers and if JS is slow.
        initial={{ y: 24, rotateX: 4 }}
        animate={{ y: 0, rotateX: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: '50% 0%' }}
      >
        {children}
      </m.div>
    </div>
  )
}
