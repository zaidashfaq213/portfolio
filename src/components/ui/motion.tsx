'use client'

import {
  animate,
  m,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion'
import { useEffect, useRef, type ReactNode, type PointerEvent } from 'react'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

/* ---------------------------------------------------------------- Reveal */

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'li' | 'p' | 'span'
}) {
  const Comp = m[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Comp>
  )
}

/* ------------------------------------------------------- 3D split heading */

const lineVariants: Variants = {
  hidden: {},
  show: (stagger: number) => ({ transition: { staggerChildren: stagger } }),
}
const charVariants: Variants = {
  hidden: { rotateX: -95, y: '0.35em', opacity: 0 },
  show: { rotateX: 0, y: 0, opacity: 1, transition: { duration: 1, ease: EASE } },
}

/** Letters flip up from a 3D hinge. Screen readers get the plain text. */
export function SplitText3D({
  text,
  className,
  stagger = 0.03,
  delay = 0,
  immediate = false,
}: {
  text: string
  className?: string
  stagger?: number
  delay?: number
  immediate?: boolean
}) {
  const words = text.split(' ')
  const inViewProps = immediate
    ? { animate: 'show' }
    : { whileInView: 'show', viewport: { once: true, margin: '-60px' } }

  return (
    <m.span
      className={`inline-block perspective ${className ?? ''}`}
      initial="hidden"
      {...inViewProps}
      custom={stagger}
      variants={lineVariants}
      transition={{ delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, wi) => (
        <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch, ci) => (
            <m.span
              key={ci}
              variants={charVariants}
              className="inline-block origin-[50%_100%] preserve-3d"
            >
              {ch}
            </m.span>
          ))}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </m.span>
  )
}

/* ------------------------------------------------------------- Tilt card */

/** Pointer-driven 3D tilt with a soft spotlight that follows the cursor. */
export function TiltCard({
  children,
  className,
  max = 10,
  glare = true,
}: {
  children: ReactNode
  className?: string
  max?: number
  glare?: boolean
}) {
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 180, damping: 20, mass: 0.6 })
  const sy = useSpring(py, { stiffness: 180, damping: 20, mass: 0.6 })
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const gx = useTransform(sx, (v) => `${v * 100}%`)
  const gy = useTransform(sy, (v) => `${v * 100}%`)
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(79,70,255,0.10), transparent 60%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <div className="perspective h-full">
      <m.div
        onPointerMove={onMove}
        onPointerLeave={reset}
        style={{ rotateX, rotateY }}
        className={`group relative h-full preserve-3d ${className ?? ''}`}
      >
        {glare && (
          <m.div
            aria-hidden
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {children}
      </m.div>
    </div>
  )
}

/* -------------------------------------------------------------- Magnetic */

export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 })

  return (
    <m.div
      className="inline-block"
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </m.div>
  )
}

/* --------------------------------------------------------------- Counter */

export function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    if (!inView || !ref.current) return
    const node = ref.current
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, to, suffix])

  // Server-rendered final value keeps the number crawlable and avoids layout shift.
  return (
    <span ref={ref} className="tabular-nums">
      {to}
      {suffix}
    </span>
  )
}

/* -------------------------------------------------------- Section header */

export function SectionHeader({
  eyebrow,
  title,
  accent,
  intro,
  align = 'left',
}: {
  eyebrow: string
  title: string
  accent?: string
  intro?: string
  align?: 'left' | 'split'
}) {
  return (
    <div
      className={
        align === 'split'
          ? 'grid gap-8 md:grid-cols-12 md:items-end'
          : 'max-w-3xl'
      }
    >
      <div className={align === 'split' ? 'md:col-span-7' : ''}>
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <h2 className="display mt-6 text-[clamp(2.5rem,6vw,5.25rem)]">
          <SplitText3D text={title} />
          {accent && (
            <>
              {' '}
              <span className="serif-accent text-fg-muted">
                <SplitText3D text={accent} delay={0.15} />
              </span>
            </>
          )}
        </h2>
      </div>
      {intro && (
        <Reveal delay={0.15} className={align === 'split' ? 'md:col-span-5 md:pb-3' : 'mt-6'}>
          <p className="max-w-md text-base leading-relaxed text-fg-muted md:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  )
}
