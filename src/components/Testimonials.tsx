'use client'

import { AnimatePresence, m, type PanInfo } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { formatMonth, reviews } from '@/lib/data'
import { Reveal, SectionHeader } from './ui/motion'

const AUTOPLAY_MS = 7000
const DEPTH = 3

export default function Testimonials({ bare = false }: { bare?: boolean }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 1])
  const [paused, setPaused] = useState(false)
  const n = reviews.length

  const go = useCallback(
    (step: number) => setState(([i]) => [(i + step + n) % n, step >= 0 ? 1 : -1]),
    [n]
  )
  const goTo = (target: number) => setState(([i]) => [target, target >= i ? 1 : -1])

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => {
      if (document.visibilityState === 'visible') go(1)
    }, AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [index, paused, go])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -80 || info.velocity.x < -400) go(1)
    else if (info.offset.x > 80 || info.velocity.x > 400) go(-1)
  }

  const stack = Array.from({ length: DEPTH }, (_, o) => ({ o, r: reviews[(index + o) % n], i: (index + o) % n }))

  return (
    <section className={`relative overflow-hidden ${bare ? 'pb-12 pt-4' : 'py-28 md:py-40'}`}>
      <div className="container grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          {!bare && <SectionHeader eyebrow="Testimonials" title="Kind" accent="words." />}
          <Reveal delay={0.1}>
            <div className={`${bare ? '' : 'mt-10'} flex items-end gap-4`}>
              <span className="display text-7xl">5.0</span>
              <div className="pb-2">
                <Stars />
                <p className="mt-1 text-sm text-fg-muted">from {n} client reviews</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-10 hidden border-t border-line lg:block">
              {reviews.map((r, i) => (
                <li key={r.name}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={i === index}
                    className={`flex w-full items-center justify-between border-b border-line py-3 text-left text-sm transition-colors ${
                      i === index ? 'text-fg' : 'text-fg-faint hover:text-fg-muted'
                    }`}
                  >
                    <span>{r.name}</span>
                    <span className="truncate pl-4 font-mono text-[11px]">{r.project}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div
          className="lg:col-span-8"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            className="relative h-[34rem] [perspective:1600px] sm:h-[28rem] md:h-[26rem]"
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
          >
            <AnimatePresence initial={false} custom={dir}>
              {stack
                .slice()
                .reverse()
                .map(({ o, r, i }) => (
                  <m.figure
                    key={r.name}
                    custom={dir}
                    initial={{ opacity: 0, z: -DEPTH * 90, y: -DEPTH * 22, rotateX: 8 }}
                    animate={{
                      opacity: o === 0 ? 1 : 0.55 - o * 0.15,
                      z: -o * 90,
                      y: -o * 22,
                      rotateX: o * 4,
                      rotateY: 0,
                      x: 0,
                    }}
                    variants={{
                      exit: (d: number) => ({
                        x: d * -420,
                        rotateY: d * -40,
                        opacity: 0,
                        transition: { duration: 0.6 },
                      }),
                    }}
                    exit="exit"
                    transition={{ duration: 0.8 }}
                    drag={o === 0 ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.6}
                    onDragEnd={onDragEnd}
                    aria-hidden={o !== 0}
                    aria-label={o === 0 ? `Review ${i + 1} of ${n}` : undefined}
                    className={`absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] border border-line bg-ink-900 p-7 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.16)] md:p-12 ${
                      o === 0 ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                    }`}
                    style={{ zIndex: DEPTH - o }}
                  >
                    <span aria-hidden className="serif-accent -mb-6 -mt-4 select-none text-8xl leading-none text-accent">
                      &ldquo;
                    </span>
                    <blockquote className="flex-1 select-none text-lg leading-relaxed tracking-[-0.01em] md:text-2xl md:leading-[1.45]">
                      {r.comment}
                    </blockquote>
                    <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-6">
                      <div className="flex items-center gap-4">
                        <span className="grid h-11 w-11 place-items-center rounded-full bg-fg text-sm font-semibold text-ink">
                          {r.name
                            .split(' ')
                            .map((p) => p[0])
                            .join('')}
                        </span>
                        <div>
                          <p className="font-medium">{r.name}</p>
                          <p className="text-sm text-fg-muted">{r.project}</p>
                        </div>
                      </div>
                      <span className="hidden font-mono text-xs text-fg-faint sm:block">{formatMonth(r.date)}</span>
                    </figcaption>
                  </m.figure>
                ))}
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-between">
            <div className="flex items-center gap-4 font-mono text-sm">
              <span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span>
              <div className="relative h-px w-24 overflow-hidden bg-line">
                <m.span
                  key={`${index}-${paused}`}
                  className="absolute inset-y-0 left-0 w-full origin-left bg-accent"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0 : 1 }}
                  transition={{ duration: paused ? 0.2 : AUTOPLAY_MS / 1000, ease: 'linear' }}
                />
              </div>
              <span className="tabular-nums text-fg-faint">{String(n).padStart(2, '0')}</span>
            </div>
            <div className="flex gap-2">
              <NavButton label="Previous review" onClick={() => go(-1)} flip />
              <NavButton label="Next review" onClick={() => go(1)} />
            </div>
          </div>
          <p className="sr-only" aria-live="polite">
            {`Review ${index + 1} of ${n}, from ${reviews[index].name}`}
          </p>
        </div>
      </div>
    </section>
  )
}

function NavButton({ label, onClick, flip }: { label: string; onClick: () => void; flip?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:bg-accent hover:text-ink"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden className={flip ? 'rotate-180' : ''}>
        <path d="M3 8h10m0 0L8.5 3.5M13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  )
}

function Stars() {
  return (
    <div className="flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
          <path d="M10 1.5l2.6 5.5 6 .7-4.5 4.1 1.2 5.9L10 14.8l-5.3 2.9 1.2-5.9L1.4 7.7l6-.7L10 1.5z" />
        </svg>
      ))}
    </div>
  )
}
