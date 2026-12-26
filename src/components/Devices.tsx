'use client'

import type { ReactNode } from 'react'

/* ================================================================ MacBook */

export function MacBook({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full">
      {/* lid */}
      <div className="relative mx-auto w-[84%] rounded-[3.2%/5%] bg-gradient-to-b from-[#2a2b30] to-[#16171a] p-[1.5%] shadow-[0_0_0_1px_#3a3b41,0_40px_80px_-30px_rgba(15,23,42,0.6)]">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.2%/1.9%] bg-black">
          {children}
          {/* notch */}
          <span className="absolute left-1/2 top-0 z-10 h-[3.2%] w-[13%] -translate-x-1/2 rounded-b-[6px] bg-black">
            <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#1c2a3a]" />
          </span>
          {/* glass reflection */}
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.10)_0%,transparent_35%)]" />
        </div>
      </div>
      {/* hinge + base */}
      <div className="relative mx-auto h-[10px] w-[100%] sm:h-[14px]">
        <div className="absolute inset-x-0 top-0 h-full rounded-b-[40%_100%] bg-gradient-to-b from-[#e9eaee] via-[#cfd1d7] to-[#9ea1aa] shadow-[0_20px_30px_-12px_rgba(15,23,42,0.45)]" />
        <div className="absolute left-1/2 top-0 h-[45%] w-[15%] -translate-x-1/2 rounded-b-lg bg-gradient-to-b from-[#b9bcc4] to-[#d8dae0]" />
      </div>
    </div>
  )
}

/* ================================================================= iPhone */

export function IPhone({ children }: { children: ReactNode }) {
  return (
    <div className="relative rounded-[18%/8.5%] bg-gradient-to-br from-[#d5d7dd] via-[#8f929b] to-[#4c4e55] p-[2.2%] shadow-[0_40px_70px_-25px_rgba(15,23,42,0.6)]">
      <div className="rounded-[16.5%/7.8%] bg-[#0a0a0c] p-[3%]">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[14%/6.5%] bg-white">
          {children}
          <span className="absolute left-1/2 top-[1.8%] z-10 h-[3.6%] w-[32%] -translate-x-1/2 rounded-full bg-black" />
          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.18)_0%,transparent_30%)]" />
        </div>
      </div>
      {/* side buttons */}
      <span className="absolute -left-[2.5%] top-[22%] h-[6%] w-[2.5%] rounded-l bg-[#8f929b]" />
      <span className="absolute -left-[2.5%] top-[31%] h-[9%] w-[2.5%] rounded-l bg-[#8f929b]" />
      <span className="absolute -right-[2.5%] top-[27%] h-[13%] w-[2.5%] rounded-r bg-[#8f929b]" />
    </div>
  )
}

/* ====================================================== mobile app screens */

function StatusBar({ dark }: { dark?: boolean }) {
  return (
    <div className={`flex items-center justify-between px-[8%] pt-[4.5%] text-[8px] font-semibold ${dark ? 'text-white' : 'text-[#0F172A]'}`}>
      <span>9:41</span>
      <span className="flex items-center gap-1">
        <span className="flex items-end gap-[1px]">
          {[3, 4, 5, 6].map((h) => (
            <span key={h} className="w-[2px] rounded-sm bg-current" style={{ height: h }} />
          ))}
        </span>
        <span className="h-[6px] w-[12px] rounded-[2px] border border-current p-[1px]">
          <span className="block h-full w-3/4 rounded-[1px] bg-current" />
        </span>
      </span>
    </div>
  )
}

function TabBar({ active, dark }: { active: number; dark?: boolean }) {
  return (
    <div className={`absolute inset-x-[5%] bottom-[3%] flex justify-around rounded-full py-[3%] ${dark ? 'bg-white/10' : 'bg-[#0F172A]'}`}>
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className={`h-[14px] w-[14px] rounded-full ${i === active ? 'bg-[#A5A0FF]' : 'bg-white/25'}`} />
      ))}
    </div>
  )
}

/** Fintech wallet */
function WalletApp() {
  return (
    <div className="relative h-full bg-[#F6F7FB] text-[#0F172A]">
      <StatusBar />
      <div className="px-[7%] pt-[6%]">
        <p className="text-[8px] text-slate-500">Good morning,</p>
        <p className="text-[12px] font-semibold">Sara Ahmed</p>
        <div className="mt-[6%] rounded-2xl bg-gradient-to-br from-[#4F46E5] via-[#6D28D9] to-[#9333EA] p-[7%] text-white shadow-lg">
          <p className="text-[7px] opacity-80">Total balance</p>
          <p className="mt-0.5 text-[17px] font-bold tracking-tight">$24,563.80</p>
          <div className="mt-[10%] flex items-end justify-between text-[7px]">
            <span className="opacity-80">•••• 4821</span>
            <span className="font-bold italic">VISA</span>
          </div>
        </div>
        <div className="mt-[7%] grid grid-cols-4 gap-1 text-center text-[6.5px] text-slate-600">
          {['Send', 'Request', 'Top up', 'Bills'].map((a, i) => (
            <div key={a}>
              <span className={`mx-auto grid h-6 w-6 place-items-center rounded-xl ${i === 0 ? 'bg-[#4F46E5] text-white' : 'bg-white shadow-sm'}`}>
                <span className="h-2 w-2 rounded-sm border border-current" />
              </span>
              <p className="mt-1">{a}</p>
            </div>
          ))}
        </div>
        <div className="mt-[7%] flex items-center justify-between">
          <p className="text-[9px] font-semibold">Recent</p>
          <p className="text-[7px] text-[#4F46E5]">See all</p>
        </div>
        {[
          ['Blue Bottle Coffee', '-$6.40', '#F97352'],
          ['Salary — Zarox', '+$4,200', '#10B981'],
          ['Netflix', '-$15.99', '#E11D48'],
        ].map(([n, v, c]) => (
          <div key={n} className="mt-[4%] flex items-center gap-2 rounded-xl bg-white p-[3.5%] shadow-sm">
            <span className="h-5 w-5 rounded-lg" style={{ background: c }} />
            <span className="flex-1 text-[7.5px] font-medium">{n}</span>
            <span className={`text-[7.5px] font-semibold ${v.startsWith('+') ? 'text-emerald-600' : ''}`}>{v}</span>
          </div>
        ))}
      </div>
      <TabBar active={0} />
    </div>
  )
}

/** Fitness / health tracker (dark) */
function FitnessApp() {
  return (
    <div className="relative h-full bg-[#0B0D14] text-white">
      <StatusBar dark />
      <div className="px-[7%] pt-[6%]">
        <p className="text-[12px] font-semibold">Today</p>
        <p className="text-[7.5px] text-white/50">Thursday, 26 Nov</p>
        <div className="relative mx-auto mt-[8%] aspect-square w-[72%]">
          <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
            {[
              [44, '#F97352', 0.78],
              [34, '#A5A0FF', 0.62],
              [24, '#34D399', 0.9],
            ].map(([r, c, v]) => (
              <g key={String(c)}>
                <circle cx="50" cy="50" r={r as number} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                <circle
                  cx="50"
                  cy="50"
                  r={r as number}
                  fill="none"
                  stroke={c as string}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * (r as number) * (v as number)} 999`}
                />
              </g>
            ))}
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <p className="text-[14px] font-bold">8,412</p>
              <p className="text-[6.5px] text-white/50">steps</p>
            </div>
          </div>
        </div>
        <div className="mt-[8%] grid grid-cols-3 gap-1.5 text-center">
          {[
            ['540', 'kcal', '#F97352'],
            ['42', 'min', '#A5A0FF'],
            ['7.2', 'km', '#34D399'],
          ].map(([v, l, c]) => (
            <div key={l} className="rounded-xl bg-white/[0.06] py-[10%]">
              <p className="text-[10px] font-bold" style={{ color: c }}>{v}</p>
              <p className="text-[6.5px] text-white/50">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-[6%] rounded-xl bg-white/[0.06] p-[5%]">
          <p className="text-[7.5px] text-white/60">Heart rate</p>
          <svg viewBox="0 0 120 30" className="mt-1 w-full">
            <path d="M0 18 L20 18 L26 6 L32 26 L38 14 L60 14 L66 4 L72 24 L78 16 L120 16" fill="none" stroke="#F97352" strokeWidth="1.8" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      <TabBar active={1} dark />
    </div>
  )
}

/** Food delivery / commerce */
function DeliveryApp() {
  return (
    <div className="relative h-full bg-white text-[#0F172A]">
      <StatusBar />
      <div className="px-[7%] pt-[5%]">
        <p className="text-[7px] text-slate-500">Deliver to</p>
        <p className="text-[10px] font-semibold">Gulberg III, Lahore ▾</p>
        <div className="mt-[5%] rounded-xl bg-slate-100 px-[5%] py-[4%] text-[7.5px] text-slate-400">Search dishes, restaurants…</div>
        <div className="mt-[6%] overflow-hidden rounded-2xl bg-gradient-to-br from-[#F97352] to-[#E11D48] p-[6%] text-white">
          <p className="text-[7px] font-medium opacity-90">Weekend deal</p>
          <p className="text-[13px] font-bold leading-tight">40% off<br />your first order</p>
          <span className="mt-2 inline-block rounded-full bg-white px-2 py-0.5 text-[6.5px] font-semibold text-[#E11D48]">Order now</span>
        </div>
        <div className="mt-[6%] flex gap-1.5 text-[6.5px]">
          {['🍔 Burgers', '🍕 Pizza', '🥗 Healthy'].map((c, i) => (
            <span key={c} className={`rounded-full px-2 py-1 ${i === 0 ? 'bg-[#0F172A] text-white' : 'bg-slate-100'}`}>{c}</span>
          ))}
        </div>
        {[
          ['Smash House', '4.8 · 20–30 min', 'from-amber-300 to-orange-500'],
          ['Napoli Pizza Co.', '4.7 · 25–35 min', 'from-rose-300 to-red-500'],
        ].map(([n, m, g]) => (
          <div key={n} className="mt-[5%] flex items-center gap-2">
            <span className={`h-9 w-12 rounded-lg bg-gradient-to-br ${g}`} />
            <div>
              <p className="text-[8px] font-semibold">{n}</p>
              <p className="text-[6.5px] text-slate-500">★ {m}</p>
            </div>
          </div>
        ))}
      </div>
      <TabBar active={2} />
    </div>
  )
}

export const phoneScreens = [WalletApp, FitnessApp, DeliveryApp]
