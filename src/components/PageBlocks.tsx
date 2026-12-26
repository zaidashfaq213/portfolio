import Link from 'next/link'
import { experience, processSteps, profile } from '@/lib/data'
import { Magnetic, Reveal, SectionHeader, SplitText3D, TiltCard } from './ui/motion'

/* --------------------------------------------------------------- PageHero */

export function PageHero({
  index,
  eyebrow,
  title,
  accent,
  intro,
}: {
  index: string
  eyebrow: string
  title: string
  accent?: string
  intro?: string
}) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-40 md:pb-24 md:pt-48">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(77,118,255,0.16),transparent)] blur-2xl" />
        <div className="grid-floor absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_top,#000_10%,transparent_65%)]" />
      </div>
      <div className="container">
        <div className="flex items-center gap-4 font-mono text-xs text-fg-faint">
          <span className="text-accent">{index}</span>
          <span className="h-px w-10 bg-line" />
          <span className="uppercase tracking-[0.2em]">{eyebrow}</span>
        </div>
        <h1 className="display mt-8 max-w-6xl text-[clamp(3rem,9vw,8.5rem)]">
          <SplitText3D text={title} immediate delay={0.1} stagger={0.03} />
          {accent && (
            <>
              {' '}
              <span className="serif-accent text-accent">
                <SplitText3D text={accent} immediate delay={0.35} stagger={0.03} />
              </span>
            </>
          )}
        </h1>
        {intro && (
          <Reveal delay={0.5} className="mt-10 grid md:grid-cols-12">
            <p className="text-lg leading-relaxed text-fg-muted md:col-span-6 md:col-start-7 md:text-xl">{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- CtaBand */

export function CtaBand({ next }: { next?: { label: string; href: string } }) {
  return (
    <section className="container py-24 md:py-32">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-line bg-ink-900 px-6 py-16 md:px-16 md:py-24">
          <div aria-hidden className="absolute -right-40 -top-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(closest-side,rgba(79,70,255,0.16),transparent)] blur-2xl" />
          <div aria-hidden className="grid-floor absolute inset-0 -z-10 opacity-30 [mask-image:linear-gradient(to_left,#000,transparent_70%)]" />
          <span className="eyebrow">Next step</span>
          <h2 className="display mt-6 max-w-4xl text-[clamp(2.5rem,6.5vw,6rem)]">
            Have a product in mind? <span className="serif-accent text-fg-muted">Let&apos;s talk.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link href="/contact" className="btn-primary">
                Start a project ↗
              </Link>
            </Magnetic>
            <a href={profile.companyUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Visit {profile.companyDomain}
            </a>
          </div>
          {next && (
            <Link
              href={next.href}
              className="group mt-16 flex items-center justify-between border-t border-line pt-8 text-fg-muted transition-colors hover:text-fg"
            >
              <span className="font-mono text-xs uppercase tracking-[0.2em]">Next page</span>
              <span className="display flex items-center gap-4 text-3xl text-fg md:text-5xl">
                {next.label}
                <span className="inline-block transition-transform duration-500 group-hover:translate-x-2">→</span>
              </span>
            </Link>
          )}
        </div>
      </Reveal>
    </section>
  )
}

/* ------------------------------------------------------- Founder & career */

export function Founder() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeader eyebrow="Experience" title="Where I’ve" accent="built & led." />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-md leading-relaxed text-fg-muted">
              {profile.company} is my software studio — a focused team building web platforms, SaaS products and custom
              business systems. I lead strategy and client partnerships, and I still write production code every week.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <a
              href={profile.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-line py-2 pl-2 pr-5 text-sm transition-colors hover:border-accent/50"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-xs font-bold text-ink">Z</span>
              {profile.companyDomain}
              <span className="text-fg-muted">↗</span>
            </a>
          </Reveal>
        </div>

        <ol className="relative lg:col-span-7">
          <span aria-hidden className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-accent via-line to-transparent" />
          {experience.map((e, i) => (
            <Reveal as="li" key={e.role + e.org} delay={i * 0.08} className="relative pb-6 pl-14">
              <span
                aria-hidden
                className={`absolute left-0 top-7 grid h-10 w-10 place-items-center rounded-xl text-sm font-bold ${
                  e.current
                    ? 'bg-gradient-to-br from-accent to-violet-600 text-white shadow-[0_10px_25px_-8px_rgb(var(--accent)/0.6)]'
                    : 'border border-line bg-ink text-fg'
                }`}
              >
                {e.org[0]}
              </span>
              <TiltCard className="panel p-6 md:p-8" max={4}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{e.role}</h3>
                    <p className="mt-1 text-sm text-fg-muted">
                      {e.href ? (
                        <a href={e.href} target="_blank" rel="noopener noreferrer" className="font-medium text-accent hover:underline">
                          {e.org}
                        </a>
                      ) : (
                        <span className="font-medium text-fg">{e.org}</span>
                      )}
                      <span className="mx-2 text-fg-faint">·</span>
                      {e.location}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] ${
                      e.current ? 'bg-accent-soft text-accent' : 'border border-line text-fg-muted'
                    }`}
                  >
                    {e.period}
                  </span>
                </div>

                <p className="mt-4 leading-relaxed text-fg-muted">{e.text}</p>

                <ul className="mt-4 space-y-2">
                  {e.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-fg-muted">
                      <svg width="16" height="16" viewBox="0 0 16 16" className="mt-0.5 shrink-0 text-accent" aria-hidden>
                        <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                  <ul className="flex flex-wrap gap-1.5">
                    {e.stack.map((t) => (
                      <li key={t} className="rounded-full bg-ink-900 px-2.5 py-1 text-[11px] text-fg-muted ring-1 ring-line">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center gap-2">
                    {e.href && (
                      <a href={e.href} target="_blank" rel="noopener noreferrer" aria-label={`${e.org} website`} className="grid h-8 w-8 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:border-accent/40 hover:text-accent">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                          <circle cx="12" cy="12" r="9" />
                          <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
                        </svg>
                      </a>
                    )}
                    {e.linkedin && (
                      <a href={e.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${e.org} on LinkedIn`} className="grid h-8 w-8 place-items-center rounded-full border border-line text-[#0A66C2] transition-colors hover:border-[#0A66C2]/40">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                          <path d="M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.5-2.25 3.1V21H9z" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------------------------------------------------------------- Process */

export function Process() {
  return (
    <section className="relative border-y border-line bg-ink-900 py-24 md:py-32">
      <div className="container">
        <SectionHeader
          eyebrow="Process"
          title="From idea"
          accent="to launch."
          intro="A proven, transparent delivery process — you always know what's happening and what's next."
          align="split"
        />
        <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((p, i) => (
            <Reveal as="li" key={p.step} delay={i * 0.08} className="h-full">
              <TiltCard className="panel flex h-full flex-col bg-ink p-7" max={8}>
                <div className="flex items-center justify-between" style={{ transform: 'translateZ(30px)' }}>
                  <span className="display text-6xl text-fg/10">0{i + 1}</span>
                  <span className="h-2 w-2 rounded-full bg-accent" />
                </div>
                <h3 className="mt-12 text-xl font-medium tracking-tight" style={{ transform: 'translateZ(20px)' }}>
                  {p.step}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">{p.text}</p>
              </TiltCard>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
