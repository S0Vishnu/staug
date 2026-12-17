import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { ContactSection } from '../components/ContactSection'
import { PageMeta } from '../components/PageMeta'
import { IconCube, IconMedia, IconPeople } from '../illustrations/scenes'
import { pages, SITE_EMAIL } from '../seo/site'

const principles = [
  {
    n: 'I.',
    title: 'Precision first',
    body: 'Whether matching a developer to a project or a render to a CAD drawing, we start from your exact requirements.',
  },
  {
    n: 'II.',
    title: 'Seamless integration',
    body: 'Our professionals work inside your tools and processes; our twins drop into your website and sales experience.',
  },
  {
    n: 'III.',
    title: 'Flexible by design',
    body: 'Engagements shaped around your scope, timeline and scale — never the other way round.',
  },
]

export function AboutPage() {
  return (
    <>
      <PageMeta page="about" />
      <section className="container hero grid-2">
        <div className="stack stack-lg">
          <Breadcrumbs items={pages.about.crumbs} />
          <p className="eyebrow">About us</p>
          <h1 className="display display-hero">
            Three specialised practices. <em>One standard of precision.</em>
          </h1>
          <p className="lede measure-sm">
            STAUG augments what a business is built and grown on: the people who build it, the digital twins that let buyers experience it, and the media that brings demand to it.
          </p>
        </div>
        <div className="stack stack-lg">
          <p className="body">
            <span className="mark">Staffing</span> brings pre-vetted technology professionals into your teams — employees, contractors and temporary specialists — without the timelines of traditional hiring.
          </p>
          <p className="body">
            <span className="mark">Digital Twin</span> turns brochures, CAD layouts, palettes and floor plans into 3D digital twins and interactive product configurators buyers can explore before anything is built.
          </p>
          <p className="body">
            <span className="mark">Media</span> runs performance campaigns, SEO, social storytelling and launch creatives so your product and brand reach qualified buyers.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container section grid-3">
          {principles.map((item) => (
            <div key={item.n} className="stack stack-sm">
              <p className="numeral">{item.n}</p>
              <h3>{item.title}</h3>
              <p className="body">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container section stack stack-lg">
        <div className="stack stack-sm measure">
          <p className="eyebrow">The practices</p>
          <h2 className="display display-lg">People, and the places they sell.</h2>
        </div>
        <div className="grid-3">
          <Link className="card" to="/staff" data-cursor="Explore">
            <div className="split" style={{ alignItems: 'center' }}>
              <span className="meta">01</span>
              <IconPeople />
            </div>
            <h3 className="serif-title">Staffing</h3>
            <p className="body">
              Skilled, pre-vetted IT professionals who integrate into your teams and workflows — so you scale capability on demand.
            </p>
            <span className="card-link">Explore Staffing →</span>
          </Link>
          <Link className="card" to="/spatial" data-cursor="Explore">
            <div className="split" style={{ alignItems: 'center' }}>
              <span className="meta">02</span>
              <IconCube />
            </div>
            <h3 className="serif-title">Digital Twin</h3>
            <p className="body">
              Plot Twins, Property Twins and Product Configurators built from the CAD files and documents you already have.
            </p>
            <span className="card-link">Explore Digital Twin →</span>
          </Link>
          <Link className="card" to="/media" data-cursor="Explore">
            <div className="split" style={{ alignItems: 'center' }}>
              <span className="meta">03</span>
              <IconMedia />
            </div>
            <h3 className="serif-title">Media</h3>
            <p className="body">
              Performance digital marketing, SEO, social storytelling and launch creatives tied directly to qualified pipeline.
            </p>
            <span className="card-link">Explore Media →</span>
          </Link>
        </div>
      </section>

      <section className="container section stack stack-md measure">
        <p className="eyebrow">How an engagement starts</p>
        <h2 className="display display-lg">Tell us what needs to grow.</h2>
        <p className="body">
          Say whether you need people, a digital twin, media campaigns, or all three. STAUG replies with a proposal shaped around your scope, timeline and scale.
        </p>
        <p className="body">
          Email <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>, or use the enquiry form on this page. Detailed offers live on <Link to="/staff">Staffing</Link>, <Link to="/spatial">Digital Twin</Link> and <Link to="/media">Media</Link>.
        </p>
      </section>

      <ContactSection />
    </>
  )
}
