import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { profile, stats } from '@/lib/data'

export const runtime = 'nodejs'
export const alt = `${profile.name} — Full Stack Developer & Founder of ${profile.company}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Social share card (LinkedIn, WhatsApp, X, Facebook…) — generated at build time.
export default async function OpengraphImage() {
  const photo = await readFile(path.join(process.cwd(), 'public', profile.image))
  const photoSrc = `data:image/png;base64,${photo.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          background: 'linear-gradient(135deg, #FFFFFF 0%, #F1F0FF 55%, #FFF1EC 100%)',
          fontFamily: 'sans-serif',
          padding: 64,
          position: 'relative',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div
              style={{
                display: 'flex',
                padding: '8px 18px',
                borderRadius: 999,
                background: 'linear-gradient(90deg,#4F46E5,#7C3AED)',
                color: 'white',
                fontSize: 22,
                fontWeight: 600,
              }}
            >
              {`Founder & CEO · ${profile.company}`}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 84, fontWeight: 800, color: '#0F172A', letterSpacing: -3, lineHeight: 1 }}>
              {profile.name}
            </div>
            <div style={{ fontSize: 40, fontWeight: 600, color: '#4F46E5', marginTop: 16 }}>
              Full Stack Web & App Developer
            </div>
            <div style={{ fontSize: 26, color: '#475569', marginTop: 22, maxWidth: 620, lineHeight: 1.35 }}>
              Websites, SaaS, mobile apps & AI products — designed, engineered and shipped.
            </div>
          </div>

          <div style={{ display: 'flex', gap: 40 }}>
            {stats.slice(0, 3).map((s) => (
              <div key={s.label} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: 44, fontWeight: 800, color: '#0F172A' }}>
                  {`${s.value}${s.suffix}`}
                </div>
                <div style={{ fontSize: 18, color: '#64748B' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              display: 'flex',
              width: 400,
              height: 480,
              borderRadius: 36,
              overflow: 'hidden',
              border: '6px solid white',
              boxShadow: '0 30px 60px rgba(15,23,42,0.25)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoSrc} alt="" width={400} height={480} style={{ objectFit: 'cover', objectPosition: '50% 22%' }} />
          </div>
        </div>
      </div>
    ),
    size
  )
}
