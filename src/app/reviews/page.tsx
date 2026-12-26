import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumbJsonLd, pageMetadata, reviewsJsonLd } from '@/lib/seo'
import Testimonials from '@/components/Testimonials'
import { CtaBand, PageHero } from '@/components/PageBlocks'
import { stats } from '@/lib/data'
import { Counter, Reveal } from '@/components/ui/motion'

export const metadata: Metadata = pageMetadata({
  title: 'Client Reviews',
  description:
    "5.0-rated by 20+ clients worldwide — read real reviews of Zaid Ashfaq's web development, SaaS and mobile app work.",
  path: '/reviews',
  keywords: ['Zaid Ashfaq reviews', 'web developer reviews', 'client testimonials'],
})

export default function ReviewsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Client Reviews', '/reviews')} />
      <JsonLd data={reviewsJsonLd()} />
      <PageHero
        index="05"
        eyebrow="Reviews"
        title="Kind words from"
        accent="real clients."
        intro="Every project is a partnership. Here's what founders, teams and business owners say about the work."
      />
      <Testimonials bare />
      <section className="container py-16">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06} className="bg-ink-900 p-6 md:p-8">
              <dd className="display text-4xl md:text-5xl">
                <Counter to={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-2 text-sm text-fg-muted">{s.label}</dt>
            </Reveal>
          ))}
        </dl>
      </section>
      <CtaBand next={{ label: 'Contact', href: '/contact' }} />
    </>
  )
}
