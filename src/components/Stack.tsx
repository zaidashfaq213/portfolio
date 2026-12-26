'use client'

import { m } from 'framer-motion'
import { skillGroups, tools } from '@/lib/data'
import { Reveal, SectionHeader, TiltCard } from './ui/motion'

const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-4', 'lg:col-span-4']

export default function Stack({ bare = false }: { bare?: boolean }) {
  return (
    <section className={`relative ${bare ? 'pb-12' : 'py-28 md:py-40'}`}>
      <div className="container">
        {!bare && <SectionHeader
          eyebrow="Capabilities"
          title="The full"
          accent="stack."
          intro="End-to-end ownership: interface, API, database and delivery — so nothing gets lost between handoffs."
          align="split"
        />}

        <div className={`${bare ? '' : 'mt-16'} grid gap-4 md:grid-cols-2 lg:grid-cols-12`}>
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08} className={`h-full ${spans[i]}`}>
              <TiltCard className="panel flex h-full flex-col p-7 md:p-9" max={6}>
                <div className="flex items-start justify-between" style={{ transform: 'translateZ(40px)' }}>
                  <h3 className="display text-3xl md:text-4xl">{g.title}</h3>
                  <span className="font-mono text-sm text-fg-muted tabular-nums">{g.level}%</span>
                </div>

                <Ticks level={g.level} />

                <ul className="mt-8 grid gap-x-6 gap-y-3 text-sm text-fg-muted sm:grid-cols-2" style={{ transform: 'translateZ(20px)' }}>
                  {g.items.map((s) => (
                    <li key={s} className="flex items-center gap-3">
                      <span className="h-px w-3 bg-accent" />
                      {s}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}

          <Reveal delay={0.3} className="h-full md:col-span-2 lg:col-span-4">
            <div className="panel h-full p-7 md:p-9">
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">Toolbox</h3>
              <m.ul
                className="mt-6 flex flex-wrap gap-2"
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-60px' }}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.025 } } }}
              >
                {tools.map((t) => (
                  <m.li
                    key={t}
                    variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
                    className="rounded-full border border-line bg-fg/[0.02] px-3 py-1.5 text-xs text-fg transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {t}
                  </m.li>
                ))}
              </m.ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Ticks({ level }: { level: number }) {
  const total = 24
  const filled = Math.round((level / 100) * total)
  return (
    <m.div
      className="mt-8 flex gap-1"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.025, delayChildren: 0.2 } } }}
      aria-hidden
    >
      {Array.from({ length: total }).map((_, k) => (
        <m.span
          key={k}
          className={`h-6 flex-1 origin-bottom rounded-[2px] ${k < filled ? 'bg-accent' : 'bg-fg/[0.06]'}`}
          variants={{ hidden: { scaleY: 0.2, opacity: 0.3 }, show: { scaleY: 1, opacity: 1 } }}
        />
      ))}
    </m.div>
  )
}
