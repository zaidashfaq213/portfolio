import type { Metadata } from 'next'
import JsonLd from '@/components/JsonLd'
import { breadcrumbJsonLd, pageMetadata, projectsJsonLd } from '@/lib/seo'
import { AcademicProjects, MobileApps, ProjectsGrid } from '@/components/Projects'
import { CtaBand, PageHero } from '@/components/PageBlocks'

export const metadata: Metadata = pageMetadata({
  title: 'Projects',
  description:
    "Live projects by Zaid Ashfaq: Talkgen AI receptionist, Rivalups, SagScreen digital signage, Letting World, TrendFuelHQ, Wanbai Stoer, PetVerse and more — web platforms, SaaS and mobile apps.",
  path: '/projects',
  keywords: ['Zaid Ashfaq projects', 'Talkgen', 'Rivalups', 'SagScreen', 'Letting World', 'portfolio projects'],
})

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd('Projects', '/projects')} />
      <JsonLd data={projectsJsonLd()} />
      <PageHero
        index="02"
        eyebrow="Projects"
        title="Shipped and"
        accent="live in production."
        intro="Real platforms with real users — SaaS, marketplaces, e-commerce and mobile apps, designed and engineered end-to-end."
      />
      <section className="container pb-12">
        <ProjectsGrid />
      </section>
      <MobileApps />
      <AcademicProjects />
      <CtaBand next={{ label: 'Services', href: '/work' }} />
    </>
  )
}
