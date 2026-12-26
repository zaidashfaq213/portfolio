'use client'

import { LazyMotion, MotionConfig, domMax } from 'framer-motion'
import type { ReactNode } from 'react'

// LazyMotion + `m` components keep the initial framer-motion bundle small.
// reducedMotion="user" honours the OS "reduce motion" setting site-wide.
export default function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user" transition={{ ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </MotionConfig>
    </LazyMotion>
  )
}
