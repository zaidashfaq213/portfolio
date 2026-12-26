'use client'

import { m, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { work } from '@/lib/data'
import Link from 'next/link'
import { SectionHeader } from './ui/motion'
import Mockup from './Mockups'

type Item = (typeof work)[number]

export default function Work({ bare = false, limit }: { bare?: boolean; limit?: number }) {
  const items = limit ? work.slice(0, limit) : work
  const listRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] })

  return (
    <section className={`relative ${bare ? '' : 'pt-28 md:pt-40'}`}>
      {!bare && (
      <div className="container">
        <SectionHeader
          eyebrow="Expertise"
          title="Products I"
          accent="build & ship."
          intro="Six domains where I've designed, engineered and delivered complete systems — from data model to the last micro-interaction."
          align="split"
        />
      </div>
      )}

      <div ref={listRef} className={`container relative ${bare ? '' : 'mt-16 md:mt-24'}`}>
        {items.map((item, i) => (
          <StackCard key={item.title} item={item} i={i} total={items.length} progress={scrollYProgress} />
        ))}
      </div>
      {limit && (
        <div className="container mt-12 flex justify-center">
          <Link href="/work" className="btn-ghost">
            See all {work.length} areas of work →
          </Link>
        </div>
      )}
    </section>
  )
}

function StackCard({
  item,
  i,
  total,
  progress,
}: {
  item: Item
  i: number
  total: number
  progress: MotionValue<number>
}) {
  const start = i / total
  const targetScale = 1 - (total - i - 1) * 0.035
  const scale = useTransform(progress, [start, 1], [1, targetScale])
  const rotateX = useTransform(progress, [start, Math.min(start + 0.35, 1)], [0, i === total - 1 ? 0 : 7])
  const dim = useTransform(progress, [start, Math.min(start + 0.3, 1)], [0, i === total - 1 ? 0 : 0.45])

  return (
    <div className="sticky top-0 flex h-[88svh] items-start [perspective:1600px]" style={{ paddingTop: `calc(6.5rem + ${i * 1.1}rem)` }}>
      <m.article
        style={{ scale, rotateX }}
        className="relative w-full origin-top overflow-hidden rounded-[2rem] border border-line bg-ink shadow-[0_-10px_50px_-20px_rgba(15,23,42,0.18)]"
      >
        <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.hue} via-transparent to-transparent`} />
        <div className="relative grid gap-10 p-7 md:grid-cols-12 md:p-12">
          <div className="flex flex-col md:col-span-6">
            <div className="flex items-center gap-4 font-mono text-xs text-fg-faint">
              <span className="text-accent">{item.index}</span>
              <span className="h-px w-10 bg-line" />
              <span>/{String(total).padStart(2, '0')}</span>
            </div>
            <h3 className="display mt-8 text-[clamp(2rem,4.2vw,3.75rem)]">{item.title}</h3>
            <p className="mt-5 max-w-md leading-relaxed text-fg-muted">{item.text}</p>
            <ul className="mt-8 flex flex-wrap gap-2 md:mt-auto md:pt-10">
              {item.tags.map((t) => (
                <li key={t} className="rounded-full border border-line px-3 py-1.5 text-xs text-fg-muted">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:col-span-6 md:block md:py-4 md:pr-4">
            <Mockup index={work.indexOf(item)} />
          </div>
        </div>
        <m.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-ink" />
      </m.article>
    </div>
  )
}
