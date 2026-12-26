'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { navItems, profile } from '@/lib/data'
import SocialLinks from './SocialLinks'

export default function Header() {
  const pathname = usePathname()
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > 600 && y > prev && !open)
  })

  // Close the mobile menu and reveal the bar on every route change
  useEffect(() => {
    setOpen(false)
    setHidden(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
      <m.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-accent" />

      <m.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="container pt-4">
          <nav
            aria-label="Primary"
            className={`flex items-center justify-between rounded-full border px-2 py-2 pl-3 transition-all duration-500 ${
              scrolled || open
                ? 'border-line bg-ink/70 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.16)] backdrop-blur-xl'
                : 'border-transparent bg-transparent'
            }`}
          >
            <Link href="/" className="group flex items-center gap-3" aria-label={`${profile.name} — home`}>
              <span className="relative grid h-9 w-9 place-items-center rounded-full bg-fg text-[11px] font-bold tracking-tight text-ink transition-colors group-hover:bg-accent">
                {profile.firstName[0]}
                {profile.lastName[0]}
              </span>
              <span className="hidden leading-tight sm:block">
                <span className="block text-sm font-medium">{profile.name}</span>
                <span className="block text-[11px] text-fg-faint">
                  {profile.title}, {profile.company}
                </span>
              </span>
            </Link>

            <ul className="hidden items-center gap-1 rounded-full border border-line bg-fg/[0.02] p-1 md:flex">
              {navItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      aria-current={active ? 'page' : undefined}
                      className={`relative z-10 block rounded-full px-4 py-1.5 text-sm transition-colors ${
                        active ? 'text-ink' : 'text-fg-muted hover:text-fg'
                      }`}
                    >
                      {item.label}
                    </Link>
                    {active && (
                      <m.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-fg"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </li>
                )
              })}
            </ul>

            <div className="flex items-center gap-2">
              <Link href="/contact" className="btn-primary hidden !py-2.5 sm:inline-flex">
                Let&apos;s talk
              </Link>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="relative grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
              >
                <span className={`absolute h-px w-4 bg-fg transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[3px]'}`} />
                <span className={`absolute h-px w-4 bg-fg transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[3px]'}`} />
              </button>
            </div>
          </nav>
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-ink/95 backdrop-blur-xl md:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.75rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2.75rem) 2.75rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.75rem) 2.75rem)' }}
            transition={{ duration: 0.7 }}
          >
            <div className="container flex h-full flex-col justify-center">
              <ul className="flex flex-col gap-2 perspective">
                {[{ label: 'Home', href: '/' }, ...navItems].map((item, i) => (
                  <m.li
                    key={item.href}
                    initial={{ opacity: 0, rotateX: -80, y: 30 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.06 }}
                    className="origin-bottom"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`display flex items-baseline gap-4 py-2 text-5xl ${pathname === item.href ? 'text-accent' : ''}`}
                    >
                      <span className="font-mono text-xs text-fg-faint">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </m.li>
                ))}
              </ul>
              <m.a
                href={profile.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 0.6 } }}
                className="mt-12 text-sm text-fg-muted"
              >
                {profile.companyDomain} ↗
              </m.a>
              <SocialLinks className="mt-6" />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
