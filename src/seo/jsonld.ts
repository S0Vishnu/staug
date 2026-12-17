import { absoluteUrl, homeFaqs, OG_IMAGE, pages, SITE_EMAIL, SITE_NAME, SITE_ORIGIN, type PageId } from './site'

const organizationId = `${SITE_ORIGIN}/#organization`
const websiteId = `${SITE_ORIGIN}/#website`

const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name: SITE_NAME,
  url: SITE_ORIGIN,
  email: SITE_EMAIL,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_ORIGIN}/favicon.svg`,
  },
  description:
    'STAUG augments what builds and grows a business — pre-vetted technology staffing, 3D digital twins & configurators, and digital marketing media.',
}

const website = {
  '@type': 'WebSite',
  '@id': websiteId,
  name: SITE_NAME,
  url: SITE_ORIGIN,
  publisher: { '@id': organizationId },
  inLanguage: 'en',
}

function webPage(id: PageId, type = 'WebPage') {
  const page = pages[id]
  return {
    '@type': type,
    '@id': `${absoluteUrl(page.path)}#webpage`,
    url: absoluteUrl(page.path),
    name: page.title,
    description: page.description,
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    inLanguage: 'en',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${SITE_ORIGIN}${OG_IMAGE.path}`,
      width: OG_IMAGE.width,
      height: OG_IMAGE.height,
    },
  }
}

function breadcrumbs(id: PageId) {
  const crumbs = pages[id].crumbs
  if (crumbs.length < 2) return null
  return {
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(pages[id].path)}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

const staffService = {
  '@type': 'Service',
  '@id': `${SITE_ORIGIN}/staff#service`,
  name: 'Staffing',
  serviceType: 'IT staffing',
  url: `${SITE_ORIGIN}/staff`,
  provider: { '@id': organizationId },
  description: pages.staff.description,
  audience: {
    '@type': 'BusinessAudience',
    audienceType: 'Startups, SMEs, enterprises and technology companies',
  },
}

const spatialService = {
  '@type': 'Service',
  '@id': `${SITE_ORIGIN}/spatial#service`,
  name: 'Digital Twin',
  serviceType: '3D digital twins and product configurators',
  url: `${SITE_ORIGIN}/spatial`,
  provider: { '@id': organizationId },
  description: pages.spatial.description,
  audience: {
    '@type': 'BusinessAudience',
    audienceType: 'Real estate developers, builders, product brands and agencies',
  },
}

const mediaService = {
  '@type': 'Service',
  '@id': `${SITE_ORIGIN}/media#service`,
  name: 'Media',
  serviceType: 'Digital marketing and performance media',
  url: `${SITE_ORIGIN}/media`,
  provider: { '@id': organizationId },
  description: pages.media.description,
  audience: {
    '@type': 'BusinessAudience',
    audienceType: 'Growth-focused brands, real estate developers and technology businesses',
  },
}

const faqPage = {
  '@type': 'FAQPage',
  '@id': `${SITE_ORIGIN}/#faq`,
  url: `${SITE_ORIGIN}/`,
  mainEntity: homeFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export function buildGraph(id: PageId) {
  const graph: Record<string, unknown>[] = [organization, website]

  graph.push(webPage(id, id === 'about' ? 'AboutPage' : 'WebPage'))

  const crumbs = breadcrumbs(id)
  if (crumbs && id !== 'notFound') graph.push(crumbs)
  if (id === 'home') graph.push(faqPage)
  if (id === 'staff') graph.push(staffService)
  if (id === 'spatial') graph.push(spatialService)
  if (id === 'media') graph.push(mediaService)

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export type SeoGraph = ReturnType<typeof buildGraph>
