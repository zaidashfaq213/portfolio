import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo'
import Contact from '@/components/Contact'
import { PageHero } from '@/components/PageBlocks'

export const metadata: Metadata = pageMetadata({
  title: 'Contact — Hire Me',
  description:
    "Hire Zaid Ashfaq and Zarox Solutions for your website, SaaS, mobile app or AI chatbot. Free consultation — reply within 24 hours.",
  path: '/contact',
  keywords: ['hire Zaid Ashfaq', 'hire full stack developer', 'contact web developer'],
})

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Contact — Hire Me', '/contact')} />
      <PageHero
        index="06"
        eyebrow="Contact"
        title="Let's build"
        accent="something great."
      />
      <Contact bare />
    </>
  )
}
