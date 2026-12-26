'use client'

import { m, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { about } from '@/lib/data'
import { Reveal, TiltCard } from './ui/motion'

export default function About() {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] })
  const words = about.statement.split(' ')

  return (
    <section className="relative py-28 md:py-40">
      <div className="container grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          <Reveal>
            <span className="eyebrow">About</span>
          </Reveal>
        </div>

        <div className="md:col-span-9">
          {/* Scroll-linked word reveal */}
          <p
            ref={ref}
            className="text-[clamp(1.75rem,3.6vw,3.25rem)] font-medium leading-[1.15] tracking-[-0.03em]"
          >
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                {w}
              </Word>
            ))}
          </p>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            {about.body.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className="leading-relaxed text-fg-muted">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <div className="container mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {about.highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.08} className="h-full">
            <TiltCard className="panel p-7" max={8}>
              <div style={{ transform: 'translateZ(30px)' }}>
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-10 text-lg font-medium tracking-tight">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{h.text}</p>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return (
    <span className="relative mr-[0.25em] inline-block">
      <m.span style={{ opacity }}>{children}</m.span>
    </span>
  )
}
