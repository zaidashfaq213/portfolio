'use client'

import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, m, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { profile, reviews, stats } from '@/lib/data'
import { IPhone, MacBook, phoneScreens } from './Devices'
import { MockScreen } from './Mockups'
import { Counter, Magnetic, SplitText3D } from './ui/motion'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]
// Mockups.tsx screen indices: Analytics, Kanban, Shop, Real estate, POS
const laptopScreens = [3, 1, 0, 4, 5]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const [tick, setTick] = useState(0)
  const [desktop, setDesktop] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const update = () => setDesktop(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  const PhoneScreen = phoneScreens[tick % phoneScreens.length]

  // Rotate the designs shown on the devices
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === 'visible') setTick((t) => t + 1)
    }, 4200)
    return () => clearInterval(id)
  }, [])

  // Pointer → 3D stage (no React re-renders)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 18, mass: 0.7 })
  const sy = useSpring(my, { stiffness: 80, damping: 18, mass: 0.7 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const tiltScroll = useTransform(scrollYProgress, [0, 1], [0, 14])
  const fadeOut = useTransform(scrollYProgress, [0, 0.85], [1, 0])
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  const rotY = useTransform(sx, [-0.5, 0.5], [-16, 2])
  const rotXPointer = useTransform(sy, [-0.5, 0.5], [12, 0])
  const rotX = useTransform([rotXPointer, tiltScroll], ([a, b]) => (a as number) + (b as number))

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my])

  return (
    <section ref={ref} id="top" className="relative isolate overflow-hidden pt-32 md:pt-36">
      {/* soft colour wash */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-[-10%] h-[44rem] w-[44rem] rounded-full bg-[conic-gradient(from_180deg,rgba(79,70,229,0.16),rgba(139,92,246,0.12),rgba(249,115,82,0.12),rgba(56,189,248,0.12),rgba(79,70,229,0.16))] blur-3xl" />
      </div>

      <div className="container grid items-center gap-16 lg:grid-cols-12 lg:gap-6">
        {/* ------------------------------------------------ copy */}
        <m.div style={desktop ? { y: copyY, opacity: fadeOut } : undefined} className="relative z-10 lg:col-span-6">
          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-4 rounded-[1.4rem] border border-fg/10 bg-white/85 p-2 pr-5 shadow-[0_10px_30px_-15px_rgba(15,23,42,0.25)] backdrop-blur"
          >
            <span className="relative block h-16 w-16 shrink-0 overflow-hidden rounded-2xl ring-1 ring-fg/10 md:h-[72px] md:w-[72px]">
              <Image src={profile.image} alt={`Portrait of ${profile.name}`} fill priority sizes="72px" className="object-cover object-[50%_25%]" />
            </span>
            <span className="leading-tight">
              <span className="flex items-center gap-1.5 text-[15px] font-semibold">
                {profile.name}
                <svg width="15" height="15" viewBox="0 0 24 24" aria-label="Verified" className="text-accent">
                  <path fill="currentColor" d="M12 1l2.6 2.2 3.4-.4 1 3.3 3 1.7-1 3.2 1 3.3-3 1.7-1 3.3-3.4-.4L12 23l-2.6-2.1-3.4.4-1-3.3-3-1.7 1-3.3-1-3.2 3-1.7 1-3.3 3.4.4z" />
                  <path d="M8 12.2l2.6 2.6L16.2 9" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="mt-1 block text-[13px] text-fg-muted">
                {profile.title},{' '}
                <a href={profile.companyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
                  {profile.company}
                </a>
              </span>
              <span className="mt-1.5 flex items-center gap-1.5 text-[11px] text-emerald-600">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                Available for new projects
              </span>
            </span>
          </m.div>

          <h1 className="display mt-8 text-[clamp(2.7rem,5.4vw,5.25rem)] leading-[0.95]">
            <span className="block">
              <SplitText3D text="I build digital" immediate delay={0.2} stagger={0.03} />
            </span>
            <span className="block">
              <SplitText3D text="products that" immediate delay={0.45} stagger={0.03} />{' '}
              <span className="serif-accent pr-1 text-accent">
                <SplitText3D text="grow" immediate delay={0.7} stagger={0.05} />
              </span>
            </span>
            <span className="block text-fg/35">
              <SplitText3D text="businesses." immediate delay={0.85} stagger={0.03} />
            </span>
          </h1>

          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1, ease: EASE }}
            className="mt-7 max-w-lg text-lg leading-relaxed text-fg-muted"
          >
            I&apos;m <span className="font-medium text-fg">{profile.name}</span> — I lead {profile.company} and engineer
            fast, scalable web platforms, SaaS and mobile apps, from interface to infrastructure.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.25, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Link href="/contact" className="btn-primary group">
                Start a project
                <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/projects" className="btn-ghost">
                See live projects
              </Link>
            </Magnetic>
          </m.div>

          {/* trust row */}
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.45 }}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-2">
              {reviews.slice(0, 5).map((r, i) => (
                <span
                  key={r.name}
                  className="grid h-9 w-9 place-items-center rounded-full text-[11px] font-semibold text-white ring-2 ring-white"
                  style={{ background: ['#4F46E5', '#7C3AED', '#F97352', '#0EA5E9', '#10B981'][i] }}
                >
                  {r.name[0]}
                </span>
              ))}
            </div>
            <div className="text-sm leading-tight">
              <p className="flex items-center gap-1 font-semibold">
                <span className="text-amber-400">★★★★★</span> 5.0
              </p>
              <p className="text-fg-muted">Trusted by 20+ clients worldwide</p>
            </div>
          </m.div>
        </m.div>

        {/* ------------------------------------------------ 3D devices */}
        <m.div
          initial={{ opacity: 0, y: 50, rotateX: 20 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.4, delay: 0.3, ease: EASE }}
          className="relative lg:col-span-6 [perspective:2000px]"
        >
          <m.div style={{ rotateX: rotX, rotateY: rotY }} className="relative mx-auto w-full max-w-[660px] pb-[6%] pr-[8%] preserve-3d">
            <div aria-hidden className="absolute inset-x-[10%] bottom-0 top-[10%] -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(79,70,229,0.28),transparent)] blur-2xl" />

            <Layer z={0} x={sx} y={sy} depth={0} className="relative">
              <MacBook>
                <AnimatePresence mode="popLayout" initial={false}>
                  <m.div
                    key={laptopScreens[tick % laptopScreens.length]}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7 }}
                    className="absolute inset-0"
                  >
                    <MockScreen index={laptopScreens[tick % laptopScreens.length]} />
                  </m.div>
                </AnimatePresence>
              </MacBook>
            </Layer>

            <Layer z={110} x={sx} y={sy} depth={24} className="bottom-0 right-0 w-[27%]">
              <IPhone>
                <AnimatePresence mode="popLayout" initial={false}>
                  <m.div
                    key={tick % phoneScreens.length}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.6 }}
                    className="absolute inset-0"
                  >
                    <PhoneScreen />
                  </m.div>
                </AnimatePresence>
              </IPhone>
            </Layer>

            <Layer z={150} x={sx} y={sy} depth={30} className="-left-[2%] bottom-[14%] hidden sm:block">
              <div className="flex items-center gap-3 rounded-2xl border border-fg/10 bg-white/95 px-4 py-3 shadow-[0_20px_40px_-15px_rgba(15,23,42,0.3)] backdrop-blur">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-accent to-violet-600 text-sm font-bold text-white">
                  18+
                </span>
                <div className="leading-tight">
                  <p className="text-sm font-semibold">Products shipped</p>
                  <p className="text-[11px] text-fg-muted">Web · SaaS · Mobile</p>
                </div>
              </div>
            </Layer>

            <Layer z={140} x={sx} y={sy} depth={26} className="-top-[4%] right-[4%] hidden sm:block">
              <div className="flex items-center gap-2 rounded-full border border-fg/10 bg-white/95 py-2 pl-2 pr-4 shadow-[0_20px_40px_-15px_rgba(15,23,42,0.3)] backdrop-blur">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500/15">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs font-medium">Web · iOS · Android</span>
              </div>
            </Layer>
          </m.div>
        </m.div>
      </div>

      {/* ------------------------------------------------ stats */}
      <div className="container mt-20 pb-16 md:mt-24">
        <m.dl
          initial="hidden"
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 1.5 } } }}
          className="grid grid-cols-2 overflow-hidden rounded-3xl border border-line bg-white/70 backdrop-blur md:grid-cols-4"
        >
          {stats.map((s, i) => (
            <m.div
              key={s.label}
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.8 } } }}
              className={`p-6 md:p-8 ${i % 2 === 1 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}
            >
              <dd className="display text-4xl md:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 text-sm text-fg-muted">{s.label}</dt>
            </m.div>
          ))}
        </m.dl>
      </div>
    </section>
  )
}

/** One depth layer: translateZ + a little extra parallax on the pointer. */
function Layer({
  children,
  className,
  z,
  depth,
  x,
  y,
}: {
  children: ReactNode
  className: string
  z: number
  depth: number
  x: MotionValue<number>
  y: MotionValue<number>
}) {
  const tx = useTransform(x, [-0.5, 0.5], [-depth, depth])
  const ty = useTransform(y, [-0.5, 0.5], [-depth * 0.6, depth * 0.6])
  return (
    <m.div style={{ z, x: tx, y: ty }} className={`absolute ${className}`}>
      {children}
    </m.div>
  )
}
