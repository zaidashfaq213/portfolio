import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import Stack from '@/components/Stack'
import Marquee from '@/components/Marquee'
import { CtaBand, PageHero } from '@/components/PageBlocks'

export const metadata: Metadata = pageMetadata({
  title: 'Tech Stack',
  description:
    "Zaid Ashfaq's tech stack: React, Next.js, TypeScript, Node.js, Laravel, PHP, PostgreSQL, MongoDB, AWS, Docker and more — frontend, backend, data and delivery.",
  path: '/stack',
  keywords: ['React developer', 'Next.js developer', 'Laravel developer', 'Node.js developer'],
})

export default function StackPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Tech Stack', '/stack')} />
      <PageHero
        index="04"
        eyebrow="Capabilities"
        title="The full"
        accent="stack."
        intro="End-to-end ownership: interface, API, database and delivery — so nothing gets lost between handoffs."
      />
      <Stack bare />
      <div className="py-12">
        <Marquee />
      </div>
      <CtaBand next={{ label: 'Reviews', href: '/reviews' }} />
    </>
  )
}
