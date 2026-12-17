import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { ContactSection } from '../components/ContactSection'
import { PageMeta } from '../components/PageMeta'
import { PracticeTabs } from '../features/home/PracticeTabs'
import { IconCube, IconMedia, IconPeople, HeroHome } from '../illustrations/scenes'
import { homeFaqs } from '../seo/site'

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

export function HomePage() {
  return (
    <>
      <PageMeta page="home" />
      <section className="container hero hero-landing grid-2">
        <div className="stack stack-lg">
          <h1 className="display display-hero">
            We augment what builds a business — its <em>people</em> and its <em>spaces</em>.
          </h1>
          <p className="lede measure-sm">
            STAUG brings pre-vetted technology professionals into your teams, turns CAD layouts and floor plans into immersive 3D digital twins &amp; configurators, and drives demand with performance digital marketing media.
          </p>
          <div className="cluster">
            <Button to="/staff">Staffing →</Button>
            <Button to="/spatial" variant="ghost">Digital Twin →</Button>
            <Button to="/media" variant="ghost">Media →</Button>
          </div>
        </div>
        <HeroHome />
      </section>

      <PracticeTabs />

      <section className="container section stack stack-lg">
        <div className="stack stack-sm measure">
          <p className="eyebrow">Our businesses</p>
          <h2 className="display display-lg">Three specialised practices. One standard of precision.</h2>
          <p className="body">
            <Link to="/about">About STAUG</Link> explains how Staffing, Digital Twin and Media sit together.
          </p>
        </div>
        <div className="grid-3">
          <Link className="card" to="/staff" data-cursor="Explore">
            <div className="split" style={{ alignItems: 'center' }}>
              <span className="meta">01</span>
              <IconPeople />
            </div>
            <h3 className="serif-title">Staffing</h3>
            <p className="body">
              Skilled, pre-vetted IT professionals who integrate into your teams and workflows — so you scale capability on demand, without the timelines of traditional hiring.
            </p>
            <div className="cluster">
              <span className="chip">Employees</span>
              <span className="chip">Contractors</span>
              <span className="chip">Temporary workers</span>
            </div>
            <span className="card-link">Explore Staffing →</span>
          </Link>
          <Link className="card" to="/spatial" data-cursor="Explore">
            <div className="split" style={{ alignItems: 'center' }}>
              <span className="meta">02</span>
              <IconCube />
            </div>
            <h3 className="serif-title">Digital Twin</h3>
            <p className="body">
              3D digital twins and live product configurators — from master plots and 360° interiors down to bespoke customizable products built from CAD.
            </p>
            <div className="cluster">
              <span className="chip">Plot Twin</span>
              <span className="chip">Property Twin</span>
              <span className="chip">Product Configurator</span>
            </div>
            <span className="card-link">Explore Digital Twin →</span>
          </Link>
          <Link className="card" to="/media" data-cursor="Explore">
            <div className="split" style={{ alignItems: 'center' }}>
              <span className="meta">03</span>
              <IconMedia />
            </div>
            <h3 className="serif-title">Media</h3>
            <p className="body">
              Digital marketing built for measurable demand — performance campaigns, SEO, launch creatives and conversion funnels that turn attention into qualified buyers.
            </p>
            <div className="cluster">
              <span className="chip">Paid Media</span>
              <span className="chip">SEO &amp; Content</span>
              <span className="chip">Launch Creatives</span>
            </div>
            <span className="card-link">Explore Media →</span>
          </Link>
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

      <section className="container section stack stack-lg" aria-labelledby="faq-heading">
        <div className="stack stack-sm measure">
          <p className="eyebrow">Questions</p>
          <h2 id="faq-heading" className="display display-lg">What teams ask before they start.</h2>
        </div>
        <div className="faq-list">
          {homeFaqs.map((faq) => (
            <article key={faq.question} className="faq-item">
              <h3>{faq.question}</h3>
              <p className="body">{faq.answer}</p>
              <Link className="faq-link" to={faq.to}>{faq.link}</Link>
            </article>
          ))}
        </div>
      </section>

      <ContactSection />
    </>
  )
}
