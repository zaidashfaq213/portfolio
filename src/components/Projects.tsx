'use client'

import Image from 'next/image'
import Link from 'next/link'
import { m } from 'framer-motion'
import { academicProjects, projects, type Project } from '@/lib/data'
import { Reveal, SectionHeader, TiltCard } from './ui/motion'

/* ------------------------------------------------------------- devices */

export function BrowserFrame({ p, priority }: { p: Project; priority?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-fg/10 bg-ink shadow-[0_30px_60px_-25px_rgba(15,23,42,0.35)]">
      <div className="flex items-center gap-2 border-b border-line bg-ink-900 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
        <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
        <span className="h-2 w-2 rounded-full bg-[#28C840]" />
        <span className="mx-auto truncate rounded-md bg-ink px-3 py-0.5 text-[10px] text-fg-faint ring-1 ring-line">
          {p.domain}
        </span>
        <span className="w-8" />
      </div>
      <div className="relative aspect-[16/10] bg-ink-900">
        <Image
          src={p.image}
          alt={`${p.name} website`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 640px, 92vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  )
}

export function PhoneFrame({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative rounded-[1.6rem] bg-[#0B0D17] p-[5px] shadow-[0_30px_60px_-20px_rgba(15,23,42,0.55)] ring-1 ring-black/10 ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[1.35rem] bg-white">
        <Image src={src} alt={alt} fill sizes="200px" className="object-cover object-top" />
        <span className="absolute left-1/2 top-1.5 h-[9px] w-[34%] -translate-x-1/2 rounded-full bg-[#0B0D17]" />
      </div>
    </div>
  )
}

function DeviceStage({ p, priority }: { p: Project; priority?: boolean }) {
  return (
    <TiltCard max={7} glare={false}>
      <div className="relative preserve-3d px-2 pb-6 pt-4 sm:px-6">
        <div
          aria-hidden
          className="absolute inset-x-10 top-10 -z-10 h-2/3 rounded-full opacity-40 blur-3xl"
          style={{ background: p.accent }}
        />
        <div style={{ transform: 'translateZ(20px)' }}>
          <BrowserFrame p={p} priority={priority} />
        </div>
        {p.mobile && (
          <div className="absolute -bottom-2 right-0 w-[24%] min-w-[88px] sm:right-2" style={{ transform: 'translateZ(80px)' }}>
            <PhoneFrame src={p.mobile} alt={`${p.name} mobile app`} />
          </div>
        )}
      </div>
    </TiltCard>
  )
}

/* -------------------------------------------------------------- cards */

function ProjectCard({ p, i, featured }: { p: Project; i: number; featured?: boolean }) {
  return (
    <Reveal delay={(i % 2) * 0.08} className={featured ? 'md:col-span-2' : ''}>
      <article
        className={`group panel relative h-full overflow-hidden p-4 sm:p-6 ${
          featured ? 'grid items-center gap-8 lg:grid-cols-12 lg:p-10' : 'flex flex-col'
        }`}
      >
        <div className={featured ? 'lg:col-span-7' : ''}>
          <DeviceStage p={p} priority={featured} />
        </div>

        <div className={`flex flex-col ${featured ? 'lg:col-span-5' : 'mt-4 flex-1 px-1 sm:px-2'}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-faint">{p.category}</span>
            {p.hasApp && (
              <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-medium text-accent">Mobile app</span>
            )}
          </div>
          <h3 className={`mt-3 font-semibold tracking-tight ${featured ? 'text-4xl md:text-5xl' : 'text-2xl'}`}>{p.name}</h3>
          <p className={`mt-3 leading-relaxed text-fg-muted ${featured ? 'text-lg' : ''}`}>{p.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {p.tags.map((t) => (
              <li key={t} className="rounded-full border border-line bg-ink px-2.5 py-1 text-[11px] text-fg-muted">
                {t}
              </li>
            ))}
          </ul>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-fg"
          >
            Visit {p.domain}
            <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
          </a>
        </div>
      </article>
    </Reveal>
  )
}

/* ------------------------------------------------------------ sections */

export function ProjectsGrid({ limit }: { limit?: number }) {
  const list = limit ? projects.slice(0, limit) : projects
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {list.map((p, i) => (
        <ProjectCard key={p.slug} p={p} i={i} featured={i === 0} />
      ))}
    </div>
  )
}

export function FeaturedProjects() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="container">
        <SectionHeader
          eyebrow="Selected projects"
          title="Live products,"
          accent="real users."
          intro="A selection of platforms I've built and launched — SaaS, marketplaces, e-commerce and company sites."
          align="split"
        />
        <div className="mt-14">
          <ProjectsGrid limit={5} />
        </div>
        <Reveal className="mt-10 flex justify-center">
          <Link href="/projects" className="btn-ghost">
            View all {projects.length} live projects →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}

export function MobileApps() {
  const apps = projects.filter((p) => p.hasApp && p.mobile)
  // Spread a gentle tilt around the centre, whatever the number of apps.
  const mid = (apps.length - 1) / 2
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="container">
        <SectionHeader
          eyebrow="Mobile"
          title="Apps in"
          accent="your pocket."
          intro="Native-feel mobile apps shipped alongside their web platforms — one backend, every screen."
          align="split"
        />
        <div className="mt-16 flex flex-wrap items-end justify-center gap-6 [perspective:1600px] sm:gap-8">
          {apps.map((p, i) => {
            const angle = (i - mid) * 6
            return (
              <m.a
                key={p.slug}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0, rotateY: angle }}
                whileHover={{ rotateY: 0, y: -12, scale: 1.04 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, delay: (i % 4) * 0.08 }}
                className="group w-[42%] max-w-[180px] sm:w-[30%] md:w-[22%] lg:w-[15%]"
              >
                <PhoneFrame src={p.mobile!} alt={`${p.name} mobile app`} />
                <p className="mt-4 text-center text-sm font-semibold">{p.name}</p>
                <p className="text-center text-xs text-fg-muted">{p.category.split(' · ')[0]}</p>
              </m.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function AcademicProjects() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container">
        <SectionHeader
          eyebrow="Academic & in progress"
          title="Built to"
          accent="learn, built to last."
          intro="Final-year and academic projects (not publicly deployed), plus several client products currently in development."
          align="split"
        />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {academicProjects.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.06} className="h-full">
              <TiltCard className="panel flex h-full flex-col p-7" max={7}>
                <span className="w-fit rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-fg-faint">
                  Not deployed
                </span>
                <h3 className="mt-10 text-xl font-semibold tracking-tight">{a.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{a.text}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {a.tags.map((t) => (
                    <li key={t} className="rounded-full bg-ink-900 px-2.5 py-1 text-[11px] text-fg-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
          <Reveal delay={0.2} className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-violet-600 p-7 text-white shadow-[0_30px_60px_-25px_rgb(var(--accent)/0.6)]">
              <span className="flex items-center gap-2 text-xs font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                </span>
                In development
              </span>
              <h3 className="mt-10 text-xl font-semibold tracking-tight">Many more on the way</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/80">
                Several client platforms and apps are currently being built under NDA at Zarox Solutions.
              </p>
              <Link href="/contact" className="mt-auto inline-flex w-fit items-center gap-2 pt-6 text-sm font-medium">
                Start yours →
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
