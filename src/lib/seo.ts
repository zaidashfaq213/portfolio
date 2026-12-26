import type { Metadata } from 'next'
import { experience, profile, projects, reviews, site, socials } from './data'

const sameAs = socials.filter((s) => s.href.startsWith('http')).map((s) => s.href)

/** 5.0 across every client review — reused by the Person schema and the reviews page. */
const aggregateRating = {
  '@type': 'AggregateRating',
  ratingValue: '5.0',
  reviewCount: reviews.length,
  bestRating: 5,
  worstRating: 1,
}

/** Per-page metadata with canonical URL, Open Graph and Twitter tags. */
export function pageMetadata({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string
  description: string
  path: string
  keywords?: string[]
}): Metadata {
  const fullTitle = `${title} — ${profile.name}`
  return {
    title,
    description,
    keywords: [...keywords, ...site.keywords],
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title: fullTitle,
      description,
      siteName: profile.name,
      locale: site.locale,
    },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
  }
}

/* ------------------------------------------------------------ JSON-LD */

export const personId = `${site.url}/#person`
export const orgId = `${site.url}/#organization`

export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': personId,
        name: profile.name,
        givenName: profile.firstName,
        familyName: profile.lastName,
        url: site.url,
        image: `${site.url}${profile.image}`,
        email: `mailto:${profile.email}`,
        jobTitle: [`${profile.title}, ${profile.company}`, 'Full Stack Web & App Developer'],
        description: site.description,
        worksFor: { '@id': orgId },
        alumniOf: experience
          .filter((e) => !e.current && e.href)
          .map((e) => ({ '@type': 'Organization', name: e.org, url: e.href })),
        knowsAbout: [
          'Full stack web development',
          'Mobile app development',
          'React',
          'Next.js',
          'Node.js',
          'Laravel',
          'TypeScript',
          'SaaS',
          'E-commerce',
          'AI chatbots',
          'UI/UX design',
        ],
        aggregateRating,
        sameAs,
      },
      {
        '@type': 'Organization',
        '@id': orgId,
        name: profile.company,
        url: profile.companyUrl,
        founder: { '@id': personId },
        description: 'Software studio building websites, mobile apps, AI chatbots and custom software for growing businesses.',
      },
      {
        '@type': 'WebSite',
        '@id': `${site.url}/#website`,
        url: site.url,
        name: profile.name,
        description: site.description,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      {
        '@type': 'ProfilePage',
        '@id': `${site.url}/#profilepage`,
        url: site.url,
        name: site.title,
        mainEntity: { '@id': personId },
      },
    ],
  }
}

export function projectsJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Projects by ${profile.name}`,
    itemListElement: projects.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'CreativeWork',
        name: p.name,
        url: p.url,
        description: p.summary,
        genre: p.category,
        image: `${site.url}${p.image}`,
        creator: { '@id': personId },
      },
    })),
  }
}

/** AggregateRating + individual Review nodes, merged onto the Person by @id.
 *  Renders the ⭐ rating in Google results for the reviews page. */
export function reviewsJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': personId,
    name: profile.name,
    url: `${site.url}/reviews`,
    aggregateRating,
    review: reviews.map((r) => ({
      '@type': 'Review',
      name: r.project,
      reviewBody: r.comment,
      datePublished: `${r.date}-01`,
      author: { '@type': 'Person', name: r.name },
      reviewRating: { '@type': 'Rating', ratingValue: 5, bestRating: 5, worstRating: 1 },
      itemReviewed: { '@id': personId },
    })),
  }
}

export function breadcrumbJsonLd(name: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
      { '@type': 'ListItem', position: 2, name, item: `${site.url}${path}` },
    ],
  }
}

/** Render-safe JSON-LD (escapes `<` so content can't break out of the script tag). */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
