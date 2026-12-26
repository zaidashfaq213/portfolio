import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import About from '@/components/About'
import AboutHero from '@/components/AboutHero'
import Values from '@/components/Values'
import { CtaBand, Founder } from '@/components/PageBlocks'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    "About Zaid Ashfaq — Founder & CEO of Zarox Solutions and full stack web & app developer. Previously Full Stack Developer at Saglinks (2024–2026). 3+ years, 18+ products, 20+ clients.",
  path: '/about',
  keywords: ['about Zaid Ashfaq', 'Zaid Ashfaq Saglinks', 'Zarox Solutions founder'],
})

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('About', '/about')} />
      <AboutHero />
      <Founder />
      <About />
      <Values />
      <CtaBand next={{ label: 'Projects', href: '/projects' }} />
    </>
  )
}
