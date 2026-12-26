import Image from 'next/image'
import Link from 'next/link'
import { navItems, profile, projects } from '@/lib/data'
import SocialLinks from './SocialLinks'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative px-3 pb-3 pt-10 sm:px-4 sm:pb-4">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-line bg-gradient-to-b from-white via-ink-900 to-ink-800 shadow-[0_-20px_60px_-40px_rgba(15,23,42,0.25)]">
        {/* ambient */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-accent/[0.08] blur-3xl" />
          <div className="absolute -right-24 top-10 h-[24rem] w-[24rem] rounded-full bg-accent-2/[0.07] blur-3xl" />
          <div
            className="absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]"
            style={{ backgroundImage: 'radial-gradient(rgb(var(--fg) / 0.08) 1px, transparent 1.2px)', backgroundSize: '22px 22px' }}
          />
        </div>

        {/* ---------------------------------------------------- CTA row */}
        <div className="container grid gap-10 border-b border-line py-14 md:grid-cols-12 md:items-end md:py-20">
          <div className="md:col-span-8">
            <p className="eyebrow">Let&apos;s work together</p>
            <h2 className="display mt-5 text-[clamp(2.4rem,5.5vw,4.75rem)]">
              Got an idea?{' '}
              <span className="serif-accent text-accent">Let&apos;s make it real.</span>
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-6 inline-flex items-center gap-3 text-lg text-fg-muted transition-colors hover:text-fg md:text-xl"
            >
              {profile.email}
              <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                ↗
              </span>
            </a>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
            <Link href="/contact" className="btn-primary">
              Start a project
            </Link>
            <a href={profile.companyUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              {profile.companyDomain}
            </a>
          </div>
        </div>

        {/* ---------------------------------------------------- columns */}
        <div className="container grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative h-12 w-12 overflow-hidden rounded-2xl ring-1 ring-line">
                <Image src={profile.image} alt={profile.name} fill sizes="48px" className="object-cover object-[50%_22%]" />
              </span>
              <div className="leading-tight">
                <p className="font-semibold">{profile.name}</p>
                <p className="text-sm text-fg-muted">
                  {profile.title}, {profile.company}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-fg-muted">
              Websites, SaaS platforms, mobile apps and AI products — designed, engineered and shipped end-to-end.
            </p>
            <SocialLinks className="mt-5" />
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs text-fg-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for new projects
            </p>
          </div>

          <FooterCol title="Pages" className="lg:col-span-2">
            <FooterLink href="/">Home</FooterLink>
            {navItems.map((n) => (
              <FooterLink key={n.href} href={n.href}>
                {n.label}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Live projects" className="lg:col-span-3">
            {projects.slice(0, 6).map((p) => (
              <FooterLink key={p.slug} href={p.url} external>
                {p.name}
              </FooterLink>
            ))}
          </FooterCol>

          <FooterCol title="Connect" className="lg:col-span-3">
            <li>
              <SocialLinks variant="list" />
            </li>
            <li className="pt-1 text-sm text-fg-faint">{profile.location}</li>
          </FooterCol>
        </div>

        {/* ---------------------------------------------------- wordmark */}
        <p
          aria-hidden
          className="pointer-events-none select-none whitespace-nowrap text-center font-semibold leading-[0.78] tracking-[-0.06em] text-[15.5vw] text-transparent bg-gradient-to-b from-fg/[0.09] via-fg/[0.04] to-transparent bg-clip-text"
        >
          {profile.firstName.toUpperCase()} {profile.lastName.toUpperCase()}
        </p>

        {/* ---------------------------------------------------- bottom bar */}
        <div className="container flex flex-col gap-3 border-t border-line py-6 text-xs text-fg-faint sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {profile.name}. All rights reserved.
          </span>
          <span className="flex items-center gap-5">
            <span>
              Built by <span className="text-fg-muted">{profile.company}</span>
            </span>
            <a
              href="#main"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-fg-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              Back to top ↑
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={className}>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-fg-faint">{title}</p>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  )
}

function FooterLink({ href, external, children }: { href: string; external?: boolean; children: React.ReactNode }) {
  const cls = 'group inline-flex items-center gap-1.5 text-sm text-fg-muted transition-all duration-300 hover:text-fg'
  return (
    <li>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {children}
          <span className="text-fg-faint opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">↗</span>
        </a>
      ) : href.startsWith('mailto:') ? (
        <a href={href} className={cls}>
          {children}
        </a>
      ) : (
        <Link href={href} className={`${cls} hover:translate-x-1`}>
          {children}
        </Link>
      )}
    </li>
  )
}
