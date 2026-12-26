import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import Work from '@/components/Work'
import { CtaBand, PageHero, Process } from '@/components/PageBlocks'

export const metadata: Metadata = pageMetadata({
  title: 'Services',
  description:
    "Hire Zaid Ashfaq for e-commerce platforms, SaaS, LMS, analytics dashboards, real estate portals and POS systems — designed, engineered and shipped end-to-end.",
  path: '/work',
  keywords: ['web development services', 'SaaS development', 'e-commerce development', 'LMS development', 'POS system development'],
})

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Services', '/work')} />
      <PageHero
        index="03"
        eyebrow="Services"
        title="Products I"
        accent="build & ship."
        intro="Six domains where I've designed, engineered and delivered complete systems — from data model to the last micro-interaction."
      />
      <Work bare />
      <div className="h-24" />
      <Process />
      <CtaBand next={{ label: 'Stack', href: '/stack' }} />
    </>
  )
}
