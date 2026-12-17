import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Button } from '../components/Button'
import { ContactSection } from '../components/ContactSection'
import { PageMeta } from '../components/PageMeta'
import { HeroMissing, IconCube, IconMedia, IconPeople } from '../illustrations/scenes'
import { pages } from '../seo/site'

const ways = [
  {
    to: '/staff',
    meta: '01',
    title: 'Staffing',
    body: 'Pre-vetted technology professionals who join your team for a project or a defined period.',
    link: 'Explore Staffing →',
    icon: <IconPeople />,
  },
  {
    to: '/spatial',
    meta: '02',
    title: 'Digital Twin',
    body: 'Plot Twins, Property Twins and Product Configurators built from CAD layouts and floor plans.',
    link: 'Explore Digital Twin →',
    icon: <IconCube />,
  },
  {
    to: '/media',
    meta: '03',
    title: 'Media',
    body: 'Performance digital marketing, SEO, social storytelling and launch creatives that drive qualified pipeline.',
    link: 'Explore Media →',
    icon: <IconMedia />,
  },
]

export function NotFoundPage() {
  return (
    <>
      <PageMeta page="notFound" />
      <section className="container hero grid-2">
        <div className="stack stack-lg">
          <Breadcrumbs items={pages.notFound.crumbs} />
          <p className="eyebrow">404</p>
          <h1 className="display display-hero">This page is not on STAUG.</h1>
          <p className="lede measure-sm">
            The address may be mistyped or out of date. These are the public pages: Staffing, Digital Twin, Media, and About STAUG.
          </p>
          <div className="cluster">
            <Button to="/">Back to home</Button>
            <Button to="#contact" variant="ghost">Contact</Button>
          </div>
        </div>
        <HeroMissing />
      </section>

      <section className="container section stack stack-lg">
        <div className="stack stack-sm measure">
          <p className="eyebrow">Public pages</p>
          <h2 className="display display-lg">Start from a page that exists.</h2>
        </div>
        <div className="grid-3">
          {ways.map((way) => (
            <Link key={way.to} className="card" to={way.to} data-cursor="Explore">
              <div className="split" style={{ alignItems: 'center' }}>
                <span className="meta">{way.meta}</span>
                {way.icon}
              </div>
              <h3>{way.title}</h3>
              <p className="body">{way.body}</p>
              <span className="card-link">{way.link}</span>
            </Link>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  )
}
