'use client'

import { createContext, useContext, type ReactNode } from 'react'
import { TiltCard } from './ui/motion'

/*
 * High-fidelity product mockups rendered as vector UI (HTML + SVG).
 * Pixel-sharp on any display (1080p, 4K, retina) and ~0 KB of image weight.
 */

export default function Mockup({ index }: { index: number }) {
  const Screen = screens[index % screens.length]
  return (
    <TiltCard max={7} glare={false} className="h-full">
      <div className="relative h-full preserve-3d [transform:rotateY(-10deg)_rotateX(5deg)]">
        <Screen />
      </div>
    </TiltCard>
  )
}

/** Frameless variant: just the app UI, filling its parent (used inside device mockups). */
const Bare = createContext(false)
export function MockScreen({ index }: { index: number }) {
  const Screen = screens[index % screens.length]
  return (
    <Bare.Provider value>
      <Screen />
    </Bare.Provider>
  )
}

/* ------------------------------------------------------------------ shell */

function Browser({ url, children }: { url: string; children: ReactNode }) {
  const bare = useContext(Bare)
  if (bare)
    return <div className="theme-dark h-full w-full overflow-hidden bg-[#0C0E12] text-[10px] text-fg">{children}</div>
  return (
    <div className="theme-dark relative overflow-hidden rounded-2xl border border-fg/10 bg-[#0C0E12] text-[10px] text-fg shadow-[0_40px_80px_-30px_rgba(15,23,42,0.45)] [transform:translateZ(0)]">
      <div className="flex items-center gap-3 border-b border-fg/[0.06] bg-[#111318] px-3.5 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="mx-auto flex w-1/2 items-center justify-center gap-1.5 rounded-md bg-fg/[0.05] px-3 py-1 text-[9px] text-fg-muted">
          <svg width="8" height="9" viewBox="0 0 8 9" fill="currentColor" aria-hidden>
            <path d="M2 4V2.8a2 2 0 114 0V4h.5a.5.5 0 01.5.5v4a.5.5 0 01-.5.5h-5A.5.5 0 011 8.5v-4a.5.5 0 01.5-.5H2zm1 0h2V2.8a1 1 0 10-2 0V4z" />
          </svg>
          {url}
        </div>
        <div className="w-10" />
      </div>
      <div className="aspect-[16/10.5]">{children}</div>
    </div>
  )
}

function Float({ z = 70, className, children }: { z?: number; className: string; children: ReactNode }) {
  if (useContext(Bare)) return null
  return (
    <div
      className={`theme-dark absolute rounded-xl border border-fg/10 bg-[#14171D]/95 p-3 text-[10px] shadow-[0_24px_48px_-16px_rgba(15,23,42,0.4)] backdrop-blur-md ${className}`}
      style={{ transform: `translateZ(${z}px)` }}
    >
      {children}
    </div>
  )
}

const Avatar = ({ c, t }: { c: string; t: string }) => (
  <span className={`grid h-5 w-5 place-items-center rounded-full text-[8px] font-semibold text-ink ring-2 ring-[#0C0E12] ${c}`}>{t}</span>
)

/* ------------------------------------------------------- 01 · E-commerce */

function Shop() {
  const products = [
    { name: 'Aero Runner 2', price: '$148', tone: 'from-[#A5A0FF] to-[#6BD425]', tag: 'New' },
    { name: 'Studio Headphones', price: '$249', tone: 'from-[#7AA2FF] to-[#4A5BD9]', tag: '-20%' },
    { name: 'Field Watch 40mm', price: '$189', tone: 'from-[#FFB86B] to-[#F2785C]', tag: '' },
  ]
  return (
    <>
      <Browser url="norda.store/collections/new">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-fg/[0.06] px-5 py-3">
            <span className="text-[13px] font-bold tracking-[0.2em]">NORDA</span>
            <div className="flex gap-4 text-fg-muted">
              <span className="text-fg">New in</span>
              <span>Men</span>
              <span>Women</span>
              <span>Sale</span>
            </div>
            <div className="flex items-center gap-3 text-fg-muted">
              <span className="rounded-md bg-fg/[0.05] px-2 py-1">Search…</span>
              <span className="relative">
                Bag
                <span className="absolute -right-3 -top-2 grid h-3.5 w-3.5 place-items-center rounded-full bg-accent text-[7px] font-bold text-ink">2</span>
              </span>
            </div>
          </div>
          <div className="flex items-end justify-between px-5 pb-3 pt-4">
            <div>
              <p className="text-[9px] uppercase tracking-[0.2em] text-fg-faint">Spring collection</p>
              <p className="mt-1 text-[17px] font-semibold tracking-tight">New arrivals</p>
            </div>
            <div className="flex gap-1.5 text-fg-muted">
              {['All', 'Footwear', 'Audio', 'Watches'].map((f, i) => (
                <span key={f} className={`rounded-full px-2.5 py-1 ${i === 0 ? 'bg-fg text-ink' : 'border border-fg/10'}`}>
                  {f}
                </span>
              ))}
            </div>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-3 px-5 pb-5">
            {products.map((p) => (
              <div key={p.name} className="flex flex-col rounded-xl border border-fg/[0.06] bg-fg/[0.02] p-2">
                <div className="relative flex-1 overflow-hidden rounded-lg bg-[#15181E]">
                  <div className={`absolute left-1/2 top-1/2 h-[58%] w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br ${p.tone} opacity-90 blur-[1px]`} />
                  <div className="absolute left-1/2 top-[60%] h-[14%] w-[70%] -translate-x-1/2 rounded-[50%] bg-black/50 blur-md" />
                  {p.tag && <span className="absolute left-2 top-2 rounded bg-fg px-1.5 py-0.5 text-[8px] font-semibold text-ink">{p.tag}</span>}
                </div>
                <div className="mt-2 flex items-center justify-between px-0.5">
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-[9px] text-fg-faint">★ 4.9 · 2.1k reviews</p>
                  </div>
                  <p className="font-semibold">{p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Browser>
      <Float z={90} className="-right-3 top-[18%] w-44">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-ink">✓</span>
          <div>
            <p className="font-semibold">Payment received</p>
            <p className="text-fg-faint">Order #4821 · Stripe</p>
          </div>
        </div>
        <p className="mt-2 text-[15px] font-semibold tracking-tight">$397.00</p>
      </Float>
      <Float z={50} className="-bottom-4 left-8 flex items-center gap-3">
        <div>
          <p className="text-fg-faint">Conversion</p>
          <p className="text-[13px] font-semibold">4.8%</p>
        </div>
        <Spark color="#A5A0FF" d="M0 18 L10 15 L20 16 L30 10 L40 12 L50 6 L60 3" />
      </Float>
    </>
  )
}

/* ------------------------------------------------------------ 02 · Kanban */

function Kanban() {
  const cols = [
    { name: 'To do', n: 4, cards: [{ t: 'Onboarding email flow', tag: 'Growth', c: 'bg-sky-300/15 text-sky-300', p: 0 }, { t: 'Rate-limit public API', tag: 'Backend', c: 'bg-violet-300/15 text-violet-300', p: 0 }] },
    { name: 'In progress', n: 3, cards: [{ t: 'Realtime presence (WS)', tag: 'Core', c: 'bg-accent/15 text-accent', p: 64 }, { t: 'Billing — annual plans', tag: 'Payments', c: 'bg-amber-300/15 text-amber-300', p: 38 }] },
    { name: 'Review', n: 2, cards: [{ t: 'Workspace permissions', tag: 'Security', c: 'bg-rose-300/15 text-rose-300', p: 90 }] },
    { name: 'Done', n: 12, cards: [{ t: 'Dark mode', tag: 'UI', c: 'bg-emerald-300/15 text-emerald-300', p: 100 }, { t: 'CSV export', tag: 'Data', c: 'bg-sky-300/15 text-sky-300', p: 100 }] },
  ]
  return (
    <>
      <Browser url="app.taskflow.io/sprint-14">
        <div className="flex h-full">
          <aside className="w-[18%] space-y-1 border-r border-fg/[0.06] p-3 text-fg-muted">
            <p className="mb-3 flex items-center gap-1.5 text-[11px] font-semibold text-fg">
              <span className="h-3 w-3 rounded bg-accent" /> Taskflow
            </p>
            {['Inbox', 'My tasks', 'Sprint 14', 'Roadmap', 'Reports'].map((x, i) => (
              <p key={x} className={`rounded-md px-2 py-1 ${i === 2 ? 'bg-fg/[0.06] text-fg' : ''}`}>{x}</p>
            ))}
          </aside>
          <div className="flex flex-1 flex-col p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[14px] font-semibold tracking-tight">Sprint 14 · Platform</p>
                <p className="text-fg-faint">Mar 3 – Mar 17 · 21 issues</p>
              </div>
              <div className="flex -space-x-1.5">
                <Avatar c="bg-accent" t="ZA" />
                <Avatar c="bg-sky-300" t="MK" />
                <Avatar c="bg-amber-300" t="RS" />
                <Avatar c="bg-rose-300" t="+4" />
              </div>
            </div>
            <div className="mt-3 grid flex-1 grid-cols-4 gap-2.5">
              {cols.map((col) => (
                <div key={col.name} className="flex flex-col gap-2 rounded-lg bg-fg/[0.02] p-2">
                  <p className="flex justify-between text-fg-muted">
                    {col.name} <span className="text-fg-faint">{col.n}</span>
                  </p>
                  {col.cards.map((c) => (
                    <div key={c.t} className="rounded-md border border-fg/[0.06] bg-[#13161B] p-2">
                      <span className={`rounded px-1.5 py-0.5 text-[8px] ${c.c}`}>{c.tag}</span>
                      <p className="mt-1.5 leading-snug">{c.t}</p>
                      {c.p > 0 && (
                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-fg/[0.06]">
                          <div className="h-full rounded-full bg-accent" style={{ width: `${c.p}%` }} />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Browser>
      <Float z={90} className="-right-4 -top-4 flex items-center gap-3">
        <Ring value={72} />
        <div>
          <p className="font-semibold">Sprint progress</p>
          <p className="text-fg-faint">15 of 21 done</p>
        </div>
      </Float>
      <Float z={55} className="-bottom-4 left-[22%] flex items-center gap-2">
        <Avatar c="bg-sky-300" t="MK" />
        <p>
          <span className="font-semibold">Maya</span> <span className="text-fg-muted">moved “Dark mode” to Done</span>
        </p>
      </Float>
    </>
  )
}

/* --------------------------------------------------------------- 03 · LMS */

function Lms() {
  const lessons = [
    ['Intro to the course', '04:12', 2],
    ['Components & props', '12:40', 2],
    ['State and effects', '18:05', 1],
    ['Data fetching', '15:22', 0],
    ['Testing your app', '21:10', 0],
  ] as const
  return (
    <>
      <Browser url="learn.academy.io/react/state">
        <div className="flex h-full">
          <div className="flex flex-1 flex-col p-4">
            <div className="relative flex-1 overflow-hidden rounded-xl bg-gradient-to-br from-[#1B2340] via-[#121628] to-[#0E1018]">
              <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_70%_30%,#4A5BD9,transparent_55%)]" />
              <div className="absolute left-4 top-4 font-mono text-[9px] leading-relaxed text-fg-muted">
                <p><span className="text-violet-300">const</span> [count, setCount] = <span className="text-sky-300">useState</span>(0)</p>
                <p><span className="text-sky-300">useEffect</span>(() =&gt; {'{'} …{'}'}, [count])</p>
              </div>
              <span className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-fg text-ink shadow-xl">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden><path d="M3 1.5v9l7.5-4.5z" /></svg>
              </span>
              <div className="absolute inset-x-3 bottom-3">
                <div className="h-1 rounded-full bg-fg/15">
                  <div className="relative h-full w-[42%] rounded-full bg-accent">
                    <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-fg" />
                  </div>
                </div>
                <div className="mt-1.5 flex justify-between text-[8px] text-fg-muted">
                  <span>07:36 / 18:05</span>
                  <span>1080p · 1.25×</span>
                </div>
              </div>
            </div>
            <p className="mt-3 text-[9px] uppercase tracking-[0.18em] text-fg-faint">Module 2 · Lesson 3</p>
            <p className="mt-0.5 text-[14px] font-semibold tracking-tight">State and effects in React</p>
          </div>
          <aside className="w-[34%] border-l border-fg/[0.06] p-3">
            <p className="font-semibold">Course content</p>
            <div className="mt-2 h-1 rounded-full bg-fg/[0.06]">
              <div className="h-full w-[46%] rounded-full bg-accent" />
            </div>
            <p className="mt-1 text-fg-faint">46% complete</p>
            <ul className="mt-3 space-y-1.5">
              {lessons.map(([t, d, s]) => (
                <li key={t} className={`flex items-center gap-2 rounded-md p-1.5 ${s === 1 ? 'bg-fg/[0.06]' : ''}`}>
                  <span className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full text-[7px] ${s === 2 ? 'bg-accent text-ink' : s === 1 ? 'border border-accent text-accent' : 'border border-fg/15'}`}>
                    {s === 2 ? '✓' : ''}
                  </span>
                  <span className={`flex-1 truncate ${s === 0 ? 'text-fg-muted' : ''}`}>{t}</span>
                  <span className="text-fg-faint">{d}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Browser>
      <Float z={90} className="-left-5 top-[30%] w-36">
        <p className="text-fg-faint">Quiz · State</p>
        <p className="mt-1 text-[20px] font-semibold leading-none tracking-tight">92%</p>
        <p className="mt-1 text-accent">Passed — 11/12</p>
      </Float>
      <Float z={60} className="-bottom-4 right-6 flex items-center gap-2">
        <span className="text-[14px]">🎓</span>
        <div>
          <p className="font-semibold">1,284 students</p>
          <p className="text-fg-faint">enrolled this month</p>
        </div>
      </Float>
    </>
  )
}

/* --------------------------------------------------------- 04 · Analytics */

function Analytics() {
  return (
    <>
      <Browser url="insights.social/overview">
        <div className="flex h-full flex-col p-4">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-semibold tracking-tight">Performance overview</p>
            <div className="flex gap-1 rounded-md bg-fg/[0.04] p-0.5 text-fg-muted">
              {['7D', '30D', '90D'].map((x, i) => (
                <span key={x} className={`rounded px-2 py-0.5 ${i === 1 ? 'bg-fg/10 text-fg' : ''}`}>{x}</span>
              ))}
            </div>
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2.5">
            {[
              ['Followers', '128.4K', '+12.6%'],
              ['Impressions', '2.31M', '+24.1%'],
              ['Engagement', '6.8%', '+1.9%'],
              ['Link clicks', '18,204', '+8.3%'],
            ].map(([l, v, d]) => (
              <div key={l} className="rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2.5">
                <p className="text-fg-faint">{l}</p>
                <p className="mt-1 text-[14px] font-semibold tracking-tight">{v}</p>
                <p className="text-accent">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-2.5 grid flex-1 grid-cols-3 gap-2.5">
            <div className="col-span-2 flex flex-col rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2.5">
              <p className="flex justify-between text-fg-muted">
                Reach <span className="flex items-center gap-1 text-fg-faint"><span className="h-1.5 w-1.5 rounded-full bg-accent" />This period</span>
              </p>
              <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="mt-2 w-full flex-1" aria-hidden>
                <defs>
                  <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor="#A5A0FF" stopOpacity="0.35" />
                    <stop offset="1" stopColor="#A5A0FF" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[25, 50, 75].map((y) => (
                  <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(255,255,255,0.05)" />
                ))}
                <path d="M0 80 C30 74 45 60 70 62 S115 48 140 50 S185 30 210 34 S255 14 300 10 L300 100 L0 100Z" fill="url(#area)" />
                <path d="M0 80 C30 74 45 60 70 62 S115 48 140 50 S185 30 210 34 S255 14 300 10" fill="none" stroke="#A5A0FF" strokeWidth="1.6" />
                <path d="M0 88 C40 84 60 78 90 80 S150 70 180 72 S240 60 300 56" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="210" cy="34" r="3" fill="#0C0E12" stroke="#A5A0FF" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="flex flex-col items-center justify-center rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2.5">
              <svg viewBox="0 0 42 42" className="h-[60%]" aria-hidden>
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="#A5A0FF" strokeWidth="5" strokeDasharray="48 52" strokeDashoffset="25" />
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="#7AA2FF" strokeWidth="5" strokeDasharray="30 70" strokeDashoffset="-23" />
                <circle cx="21" cy="21" r="15.9" fill="none" stroke="#FFB86B" strokeWidth="5" strokeDasharray="22 78" strokeDashoffset="-53" />
              </svg>
              <div className="mt-2 w-full space-y-0.5 text-fg-muted">
                {[['#A5A0FF', 'Instagram', '48%'], ['#7AA2FF', 'LinkedIn', '30%'], ['#FFB86B', 'TikTok', '22%']].map(([c, n, v]) => (
                  <p key={n} className="flex items-center justify-between">
                    <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full" style={{ background: c }} />{n}</span>
                    {v}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Browser>
      <Float z={90} className="-right-4 top-[26%] w-40">
        <p className="text-fg-faint">Engagement rate</p>
        <div className="mt-1 flex items-end justify-between">
          <p className="text-[18px] font-semibold leading-none">+38%</p>
          <Spark color="#A5A0FF" d="M0 18 L10 16 L20 17 L30 11 L40 9 L50 6 L60 2" />
        </div>
      </Float>
      <Float z={55} className="-bottom-4 left-6">
        <p className="font-semibold">Weekly report sent ✓</p>
        <p className="text-fg-faint">PDF · 12 recipients</p>
      </Float>
    </>
  )
}

/* ------------------------------------------------------- 05 · Real estate */

function RealEstate() {
  const pins = [
    { x: '22%', y: '30%', p: '$840K' },
    { x: '58%', y: '22%', p: '$1.24M', active: true },
    { x: '40%', y: '62%', p: '$615K' },
    { x: '76%', y: '58%', p: '$2.1M' },
  ]
  return (
    <>
      <Browser url="havenly.homes/search?city=austin">
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-2 border-b border-fg/[0.06] px-4 py-2.5">
            <span className="mr-2 text-[12px] font-semibold">havenly</span>
            <span className="flex-1 rounded-md bg-fg/[0.05] px-2.5 py-1 text-fg-muted">Austin, TX</span>
            {['For sale', '$500K – $2.5M', '3+ beds', 'More'].map((f) => (
              <span key={f} className="rounded-md border border-fg/10 px-2 py-1 text-fg-muted">{f}</span>
            ))}
          </div>
          <div className="flex flex-1">
            <div className="relative w-[55%] overflow-hidden bg-[#101419]">
              <svg viewBox="0 0 200 140" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                <path d="M0 40 Q60 30 100 60 T200 50" stroke="rgba(255,255,255,0.09)" strokeWidth="5" fill="none" />
                <path d="M70 0 Q80 70 60 140" stroke="rgba(255,255,255,0.07)" strokeWidth="4" fill="none" />
                <path d="M140 0 L150 140" stroke="rgba(255,255,255,0.05)" strokeWidth="3" fill="none" />
                <path d="M0 100 L200 110" stroke="rgba(255,255,255,0.05)" strokeWidth="3" fill="none" />
                <path d="M110 75 Q140 70 160 95 Q140 120 110 110 Z" fill="rgba(122,162,255,0.12)" />
                <rect x="15" y="60" width="30" height="22" rx="3" fill="rgba(79,70,255,0.05)" />
              </svg>
              {pins.map((p) => (
                <span
                  key={p.p}
                  className={`absolute -translate-x-1/2 rounded-full px-2 py-1 text-[9px] font-semibold shadow-lg ${p.active ? 'z-10 scale-110 bg-accent text-ink' : 'bg-fg text-ink'}`}
                  style={{ left: p.x, top: p.y }}
                >
                  {p.p}
                </span>
              ))}
            </div>
            <div className="flex-1 space-y-2 overflow-hidden p-3">
              <p className="text-fg-muted">
                <span className="font-semibold text-fg">148 homes</span> · Sort: Newest
              </p>
              {[
                ['$1,240,000', '2408 Lakeview Dr', '4 bd · 3 ba · 2,860 sqft', 'from-[#2B3A55] to-[#1A2233]'],
                ['$840,000', '87 Oak Hollow Ln', '3 bd · 2 ba · 1,920 sqft', 'from-[#3A3326] to-[#211D17]'],
              ].map(([price, addr, meta, g]) => (
                <div key={addr} className="flex gap-2.5 rounded-lg border border-fg/[0.06] bg-fg/[0.02] p-2">
                  <div className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md bg-gradient-to-br ${g}`}>
                    <div className="absolute bottom-0 left-1/2 h-7 w-12 -translate-x-1/2 bg-fg/15 [clip-path:polygon(50%_0,100%_40%,100%_100%,0_100%,0_40%)]" />
                  </div>
                  <div>
                    <p className="text-[12px] font-semibold tracking-tight">{price}</p>
                    <p className="text-fg-muted">{addr}</p>
                    <p className="mt-0.5 text-fg-faint">{meta}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Browser>
      <Float z={90} className="-left-4 -top-3 flex items-center gap-2">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-ink">
          <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" aria-hidden><path d="M3 1.5v9l7.5-4.5z" /></svg>
        </span>
        <div>
          <p className="font-semibold">3D virtual tour</p>
          <p className="text-fg-faint">2408 Lakeview Dr</p>
        </div>
      </Float>
      <Float z={55} className="-bottom-4 right-8">
        <p className="font-semibold">New lead · Sarah K.</p>
        <p className="text-fg-faint">Booked a viewing — Sat 11:00</p>
      </Float>
    </>
  )
}

/* -------------------------------------------------------------- 06 · POS */

function Pos() {
  const menu = [
    ['Flat white', '$4.50', '☕'],
    ['Avocado toast', '$11.00', '🥑'],
    ['Smash burger', '$14.50', '🍔'],
    ['Caesar salad', '$12.00', '🥗'],
    ['Margherita', '$13.50', '🍕'],
    ['Matcha latte', '$5.50', '🍵'],
  ]
  return (
    <>
      <Browser url="pos.tablesync.app/register">
        <div className="flex h-full">
          <div className="flex flex-1 flex-col p-3.5">
            <div className="flex gap-1.5 text-fg-muted">
              {['All', 'Coffee', 'Breakfast', 'Mains', 'Drinks'].map((c, i) => (
                <span key={c} className={`rounded-full px-2.5 py-1 ${i === 0 ? 'bg-accent text-ink' : 'bg-fg/[0.04]'}`}>{c}</span>
              ))}
            </div>
            <div className="mt-3 grid flex-1 grid-cols-3 gap-2">
              {menu.map(([n, p, e], i) => (
                <div key={n} className={`flex flex-col justify-between rounded-lg border p-2.5 ${i === 2 ? 'border-accent/60 bg-accent/[0.06]' : 'border-fg/[0.06] bg-fg/[0.02]'}`}>
                  <span className="text-[16px]">{e}</span>
                  <div>
                    <p className="font-medium">{n}</p>
                    <p className="text-fg-faint">{p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <aside className="flex w-[36%] flex-col border-l border-fg/[0.06] p-3.5">
            <p className="flex justify-between font-semibold">
              Order #208 <span className="font-normal text-fg-faint">Table 7</span>
            </p>
            <div className="mt-3 flex-1 space-y-2">
              {[['2× Smash burger', '$29.00'], ['1× Caesar salad', '$12.00'], ['2× Flat white', '$9.00']].map(([n, p]) => (
                <p key={n} className="flex justify-between">
                  <span className="text-fg-muted">{n}</span>
                  {p}
                </p>
              ))}
            </div>
            <div className="space-y-1 border-t border-fg/[0.06] pt-2 text-fg-muted">
              <p className="flex justify-between">Subtotal <span>$50.00</span></p>
              <p className="flex justify-between">Tax 8%<span>$4.00</span></p>
              <p className="flex justify-between text-[12px] font-semibold text-fg">Total <span>$54.00</span></p>
            </div>
            <span className="mt-2.5 rounded-lg bg-accent py-2 text-center font-semibold text-ink">Charge $54.00</span>
          </aside>
        </div>
      </Browser>
      <Float z={90} className="-right-4 -top-4 w-40">
        <p className="flex justify-between font-semibold">
          Kitchen · T7 <span className="font-mono text-amber-300">04:12</span>
        </p>
        <p className="mt-1.5 text-fg-muted">2× Smash burger</p>
        <p className="text-fg-muted">1× Caesar salad</p>
        <p className="mt-1.5 rounded bg-amber-300/15 px-1.5 py-0.5 text-center text-amber-300">Preparing</p>
      </Float>
      <Float z={55} className="-bottom-4 left-8 flex items-center gap-3">
        <div>
          <p className="text-fg-faint">Today&apos;s sales</p>
          <p className="text-[13px] font-semibold">$4,812</p>
        </div>
        <Spark color="#A5A0FF" d="M0 16 L10 17 L20 12 L30 13 L40 8 L50 9 L60 3" />
      </Float>
    </>
  )
}

/* ----------------------------------------------------------- tiny charts */

function Spark({ d, color }: { d: string; color: string }) {
  return (
    <svg width="60" height="20" viewBox="0 0 60 20" fill="none" aria-hidden>
      <path d={d} stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Ring({ value }: { value: number }) {
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" aria-hidden>
      <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3.5" />
      <circle
        cx="18"
        cy="18"
        r="15"
        fill="none"
        stroke="#A5A0FF"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={`${(value / 100) * 94.2} 94.2`}
        transform="rotate(-90 18 18)"
      />
      <text x="18" y="21.5" textAnchor="middle" fontSize="9" fontWeight="600" fill="#EDEDE8">
        {value}%
      </text>
    </svg>
  )
}

// Order matches `work` in src/lib/data.ts
const screens = [Shop, Kanban, Lms, Analytics, RealEstate, Pos]
