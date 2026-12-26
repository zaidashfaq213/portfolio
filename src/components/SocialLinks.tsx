import type { IconType } from 'react-icons'
import { SiInstagram, SiTiktok } from 'react-icons/si'
import { FaLinkedinIn } from 'react-icons/fa6'
import { socials, type SocialKey } from '@/lib/data'

const icons: Partial<Record<SocialKey, { Icon: IconType; color: string }>> = {
  linkedin: { Icon: FaLinkedinIn, color: '#0A66C2' },
  instagram: { Icon: SiInstagram, color: '#E1306C' },
  tiktok: { Icon: SiTiktok, color: '#0F172A' },
}

const networks = socials.filter((s) => icons[s.key])

/** Brand-coloured social profile buttons (LinkedIn, Instagram, TikTok). */
export default function SocialLinks({
  variant = 'icons',
  className = '',
}: {
  variant?: 'icons' | 'list'
  className?: string
}) {
  if (variant === 'list') {
    return (
      <ul className={`space-y-2 ${className}`}>
        {networks.map((s) => {
          const { Icon, color } = icons[s.key]!
          return (
            <li key={s.key}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer me"
                className="group flex items-center gap-3 rounded-2xl border border-line bg-white px-3 py-2.5 transition-all hover:-translate-y-0.5 hover:border-fg/15 hover:shadow-[0_10px_25px_-15px_rgba(15,23,42,0.35)]"
              >
                <span className="grid h-9 w-9 place-items-center rounded-xl" style={{ background: `${color}14`, color }}>
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-medium">{s.label}</span>
                  <span className="block text-xs text-fg-muted">{s.handle}</span>
                </span>
                <span className="ml-auto text-fg-faint transition-transform group-hover:translate-x-0.5 group-hover:text-fg">↗</span>
              </a>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {networks.map((s) => {
        const { Icon, color } = icons[s.key]!
        return (
          <li key={s.key}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer me"
              aria-label={`${s.label} — ${s.handle}`}
              title={`${s.label} · ${s.handle}`}
              className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white shadow-[0_1px_2px_rgba(15,23,42,0.06)] transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_20px_-10px_rgba(15,23,42,0.35)]"
              style={{ color }}
            >
              <Icon className="h-4 w-4" aria-hidden />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
