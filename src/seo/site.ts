export const SITE_ORIGIN = 'https://staug.in'
export const SITE_NAME = 'STAUG'
export const SITE_EMAIL = 'business@staug.in'
export const SITE_PHONE = '+91 80560 49489'
export const SITE_PHONE_HREF = 'tel:+918056049489'

/** Update when the public copy of a page changes. Used as sitemap lastmod. */
export const CONTENT_UPDATED = '2026-11-26'

export const OG_IMAGE = {
  path: '/og.png',
  width: 1200,
  height: 630,
  alt: 'STAUG — staffing, digital twins and digital marketing media',
} as const

export type PageId = 'home' | 'staff' | 'spatial' | 'media' | 'about' | 'notFound'

export type Crumb = { name: string; path: string }

export type PageSeo = {
  id: PageId
  path: string
  file: string
  title: string
  description: string
  robots: string
  index: boolean
  crumbs: readonly Crumb[]
}

const indexable = 'index, follow, max-image-preview:large'

export const pages = {
  home: {
    id: 'home',
    path: '/',
    file: 'index.html',
    title: 'STAUG — Staffing, Digital Twins & Media Marketing',
    description:
      'STAUG provides pre-vetted IT staffing, interactive 3D digital twins and product configurators, and performance-driven digital marketing media.',
    robots: indexable,
    index: true,
    crumbs: [{ name: 'Home', path: '/' }],
  },
  staff: {
    id: 'staff',
    path: '/staff',
    file: 'staff.html',
    title: 'IT Staffing Services | STAUG',
    description:
      'Scale your technology team with pre-vetted IT professionals. Project-based or dedicated staffing across engineering, design, data, AI and enterprise systems.',
    robots: indexable,
    index: true,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Staffing', path: '/staff' },
    ],
  },
  spatial: {
    id: 'spatial',
    path: '/spatial',
    file: 'spatial.html',
    title: 'Digital Twin & Product Configurators | STAUG',
    description:
      'Plot Twins, Property Twins, Product Twins and interactive configurators. Buyers explore layouts, 360° interiors and customizable products built from CAD.',
    robots: indexable,
    index: true,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Digital Twin', path: '/spatial' },
    ],
  },
  media: {
    id: 'media',
    path: '/media',
    file: 'media.html',
    title: 'Media & Digital Marketing Services | STAUG',
    description:
      'Performance media, SEO, social storytelling and conversion-focused creatives by STAUG — turning digital presence and 3D twins into qualified pipeline.',
    robots: indexable,
    index: true,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Media', path: '/media' },
    ],
  },
  about: {
    id: 'about',
    path: '/about',
    file: 'about.html',
    title: 'About STAUG | Staffing, Digital Twin & Media',
    description:
      'STAUG brings together three practices: IT staffing for technology teams, 3D digital twins & configurators, and performance-led digital marketing media.',
    robots: indexable,
    index: true,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ],
  },
  notFound: {
    id: 'notFound',
    path: '/404',
    file: '404.html',
    title: 'Page not found | STAUG',
    description: 'This page does not exist on STAUG. Visit staffing, digital twin, media marketing, or the homepage.',
    robots: 'noindex, follow',
    index: false,
    crumbs: [
      { name: 'Home', path: '/' },
      { name: 'Page not found', path: '/404' },
    ],
  },
} as const satisfies Record<PageId, PageSeo>

export const prerenderRoutes = [pages.home, pages.staff, pages.spatial, pages.media, pages.about, pages.notFound]

export type Faq = {
  question: string
  answer: string
  to: string
  link: string
}

export const homeFaqs: Faq[] = [
  {
    question: 'What does STAUG do?',
    answer:
      'STAUG augments what builds and grows a business across three practices: Staffing places pre-vetted technology professionals into your teams, Digital Twin turns CAD and floor plans into interactive 3D twins and product configurators, and Media drives measurable demand through digital marketing.',
    to: '/about',
    link: 'About the three practices',
  },
  {
    question: 'How does Staffing work?',
    answer:
      'There are two engagement models. Project-based work covers an agreed scope, timeline and deliverables. Dedicated resource engagements add professionals to your team for a defined period, under your direction. Workforce types include employees, contractors and temporary workers.',
    to: '/staff',
    link: 'See Staffing',
  },
  {
    question: 'What is a Digital Twin and Product Configurator?',
    answer:
      'Our Digital Twin practice builds Plot Twins for plotted layouts, Property Twins with 360° interiors, and interactive Product Twins & Configurators where buyers customize finishes, hardware and dimensions live.',
    to: '/spatial',
    link: 'Explore Digital Twin',
  },
  {
    question: 'What does STAUG Media cover?',
    answer:
      'STAUG Media handles performance paid media, SEO, social storytelling, launch creatives and conversion-focused landing pages — connecting your brand and digital twins directly to qualified buyer pipeline.',
    to: '/media',
    link: 'Explore Media',
  },
  {
    question: 'How do I contact STAUG?',
    answer:
      'Email business@staug.in or send an enquiry from any page. STAUG replies with a proposal for Staffing, Digital Twin, Media, or a combined engagement.',
    to: '/#contact',
    link: 'Send an enquiry',
  },
]

export function absoluteUrl(path: string) {
  if (path === '/') return `${SITE_ORIGIN}/`
  const [pathname, hash] = path.split('#')
  const base = `${SITE_ORIGIN}${pathname}`
  return hash ? `${base}#${hash}` : base
}
