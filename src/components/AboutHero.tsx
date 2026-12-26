'use client'

import Image from 'next/image'
import Link from 'next/link'
import { m, useMotionValue, useSpring, useTransform } from 'framer-motion'
import type { PointerEvent } from 'react'
import { profile, stats } from '@/lib/data'
import { Magnetic, SplitText3D } from './ui/motion'
import SocialLinks from './SocialLinks'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function AboutHero() {
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 120, damping: 18 })
  const sy = useSpring(py, { stiffness: 120, damping: 18 })
  const rotateY = useTransform(sx, [-0.5, 0.5], [-8, 8])
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6])

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width - 0.5)
    py.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section className="relative isolate overflow-hidden pb-20 pt-36 md:pb-28 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-[-8%] top-[-6%] h-[40rem] w-[40rem] rounded-full bg-[conic-gradient(from_200deg,rgba(79,70,229,0.18),rgba(139,92,246,0.12),rgba(249,115,82,0.1),rgba(79,70,229,0.18))] blur-3xl" />
      </div>

      <div className="container grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        {/* ---------------------------------------------------------- copy */}
        <div className="lg:col-span-7">
          <m.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 font-mono text-xs text-fg-faint"
          >
            <span className="text-accent">01</span>
            <span className="h-px w-10 bg-line" />
            <span className="uppercase tracking-[0.2em]">About</span>
          </m.div>

          <h1 className="display mt-8 text-[clamp(2.9rem,6.6vw,6rem)] leading-[0.95]">
            <span className="block">
              <SplitText3D text="Founder," immediate delay={0.1} stagger={0.03} />
            </span>
            <span className="block">
              <SplitText3D text="engineer &" immediate delay={0.3} stagger={0.03} />
            </span>
            <span className="serif-accent block text-accent">
              <SplitText3D text="product builder." immediate delay={0.5} stagger={0.03} />
            </span>
          </h1>

          <m.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: EASE }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-fg-muted md:text-xl"
          >
            I&apos;m <span className="font-medium text-fg">{profile.name}</span>, {profile.title} of{' '}
            <a href={profile.companyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
              {profile.company}
            </a>
            . I turn ambitious ideas into fast, reliable software — and lead the team that designs, builds and ships it.
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05, ease: EASE }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Magnetic>
              <Link href="/contact" className="btn-primary">
                Work with me ↗
              </Link>
            </Magnetic>
            <Magnetic>
              <Link href="/projects" className="btn-ghost">
                See my projects
              </Link>
            </Magnetic>
          </m.div>

          <m.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.25 }}
            className="mt-12 grid max-w-xl grid-cols-3 divide-x divide-line border-y border-line"
          >
            {stats.slice(0, 3).map((s) => (
              <div key={s.label} className="px-4 py-5 first:pl-0">
                <dd className="text-3xl font-semibold tracking-tight">
                  {s.value}
                  {s.suffix}
                </dd>
                <dt className="mt-1 text-xs leading-snug text-fg-muted">{s.label}</dt>
              </div>
            ))}
          </m.dl>

          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.4 }}
            className="mt-8 flex items-center gap-4"
          >
            <span className="text-sm text-fg-muted">Follow my work</span>
            <SocialLinks />
          </m.div>
        </div>

        {/* ------------------------------------------------------- portrait */}
        <m.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.3, delay: 0.2, ease: EASE }}
          className="relative mx-auto w-full max-w-[440px] lg:col-span-5 [perspective:1400px]"
          onPointerMove={onMove}
          onPointerLeave={() => {
            px.set(0)
            py.set(0)
          }}
        >
          <m.div style={{ rotateX, rotateY }} className="relative preserve-3d">
            {/* offset outline frame */}
            <div
              aria-hidden
              className="absolute inset-0 translate-x-5 translate-y-5 rounded-[2.25rem] border-2 border-accent/25 [transform:translateZ(-60px)]"
            />
            {/* dotted pattern behind */}
            <div
              aria-hidden
              className="absolute -left-8 -top-8 h-40 w-40 opacity-60 [transform:translateZ(-80px)]"
              style={{ backgroundImage: 'radial-gradient(rgb(var(--accent) / 0.35) 1.5px, transparent 1.5px)', backgroundSize: '14px 14px' }}
            />

            {/* gradient-border card */}
            <div className="relative rounded-[2.25rem] bg-gradient-to-br from-accent/60 via-violet-400/40 to-accent-2/50 p-[1.5px] shadow-[0_50px_100px_-40px_rgba(15,23,42,0.55)]">
              <div className="relative overflow-hidden rounded-[2.2rem] bg-gradient-to-b from-[#1E2A4A] to-[#0E1424]">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={profile.image}
                    alt={`${profile.name}, ${profile.title} of ${profile.company}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 440px, 90vw"
                    className="object-cover object-[50%_22%] [filter:contrast(1.04)_saturate(1.05)]"
                  />
                  {/* studio vignette */}
                  <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_20%,transparent_55%,rgba(10,14,30,0.45))]" />

                </div>

                {/* name plate */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-[#0E1424]/80 p-4 text-white backdrop-blur-md">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold leading-tight tracking-tight">{profile.name}</p>
                      <p className="mt-0.5 text-[13px] text-white/75">
                        {profile.title}, {profile.company}
                      </p>
                    </div>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[11px] font-bold text-[#0F172A]">
                      ZA
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* floating credentials */}
            <div
              className="absolute -left-6 top-10 rounded-2xl border border-fg/10 bg-white/95 px-4 py-3 shadow-[0_20px_40px_-15px_rgba(15,23,42,0.35)] backdrop-blur sm:-left-12"
              style={{ transform: 'translateZ(70px)' }}
            >
              <p className="text-[11px] text-fg-muted">Experience</p>
              <p className="text-xl font-semibold leading-tight tracking-tight">3+ years</p>
            </div>

            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -right-4 top-[38%] flex items-center gap-2.5 rounded-2xl border border-fg/10 bg-white/95 py-2.5 pl-2.5 pr-4 shadow-[0_20px_40px_-15px_rgba(15,23,42,0.35)] backdrop-blur transition-colors hover:border-accent/40 sm:-right-10"
              style={{ transform: 'translateZ(90px)' }}
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-accent to-violet-600 text-xs font-bold text-white">Z</span>
              <span className="leading-tight">
                <span className="block text-[13px] font-semibold">Founder & CEO</span>
                <span className="block text-[11px] text-fg-muted">{profile.companyDomain}</span>
              </span>
            </a>

            <div
              className="absolute -bottom-5 left-8 flex items-center gap-2 rounded-full border border-fg/10 bg-white/95 px-4 py-2 text-xs font-medium shadow-[0_20px_40px_-15px_rgba(15,23,42,0.35)] backdrop-blur"
              style={{ transform: 'translateZ(60px)' }}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for new projects
            </div>
          </m.div>
        </m.div>
      </div>
    </section>
  )
}
