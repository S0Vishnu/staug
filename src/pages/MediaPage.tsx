import type { ReactNode } from 'react'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { Button } from '../components/Button'
import { ContactSection } from '../components/ContactSection'
import { PageMeta } from '../components/PageMeta'
import { HeroMedia } from '../illustrations/scenes'
import { pages } from '../seo/site'

const capabilities: { title: string; body: string; icon: ReactNode }[] = [
  {
    title: 'Performance & Paid Media',
    body: 'Search, Meta, YouTube and LinkedIn campaigns engineered around cost per qualified lead and pipeline velocity.',
    icon: (
      <svg className="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M4 24l8-8 5 5 11-13" />
        <path d="M21 8h7v7" />
      </svg>
    ),
  },
  {
    title: 'Search & Content Growth',
    body: 'Technical SEO, high-intent landing pages, editorial copy and local search built to capture compounding organic demand.',
    icon: (
      <svg className="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="14" cy="14" r="9" />
        <path d="M21 21l7 7M10 14h8" />
      </svg>
    ),
  },
  {
    title: 'Social & Launch Creatives',
    body: 'Short-form video, 3D/360° twin cutdowns, static ad suites and social calendars tailored to each funnel stage.',
    icon: (
      <svg className="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="4" y="6" width="24" height="20" />
        <path d="M13 12l8 4-8 4z" />
      </svg>
    ),
  },
  {
    title: 'Landing Pages & CRO',
    body: 'Fast, high-converting campaign pages and interactive lead capture — pairing seamlessly with Plot, Property and Product Twins.',
    icon: (
      <svg className="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="4" y="5" width="24" height="22" />
        <path d="M4 11h24M10 17h12M10 21h7" />
      </svg>
    ),
  },
  {
    title: 'Brand Positioning & Copy',
    body: 'Launch messaging, brochures, pitch decks and buyer narratives written with clarity across web, print and paid touchpoints.',
    icon: (
      <svg className="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M6 26l4-10L22 4l6 6-12 12-10 4z" />
        <path d="M18 8l6 6" />
      </svg>
    ),
  },
  {
    title: 'Attribution & Analytics',
    body: 'Server-side conversion tracking, CRM integration and weekly reporting tied to booked visits, demos and revenue.',
    icon: (
      <svg className="icon" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M5 26h22M8 26V17M14 26V12M20 26V15M26 26V7" />
      </svg>
    ),
  },
]

const tracks = [
  {
    no: 'TRACK 01',
    title: 'Launch & Creative Studio',
    subtitle: 'Campaign assets built to stop the scroll and sell the detail.',
    body: 'Whether you are launching a real estate project, a flagship product or a B2B platform, we turn your Digital Twins, photography and brand guidelines into multi-format campaigns.',
    points: [
      'Ad creative suites for Meta, Google Display and YouTube',
      'Reels, walkthrough cutdowns and product reveal films',
      'Campaign landing pages with twin & configurator embeds',
      'Brochure messaging, launch emails and broker toolkits',
    ],
    featured: false,
  },
  {
    no: 'TRACK 02',
    title: 'Performance & Growth Retainer',
    subtitle: 'Always-on acquisition, SEO and conversion optimisation.',
    body: 'Full-funnel digital marketing managed end to end — from keyword and audience architecture to daily bid pacing, creative testing and CRM-verified lead quality.',
    points: [
      'Google Search, Performance Max, Meta & LinkedIn Ads',
      'Technical SEO, content clusters and local visibility',
      'A/B creative & landing page conversion optimisation',
      'Weekly reporting on CPL, qualified pipeline and ROAS',
    ],
    featured: true,
  },
]

const steps = [
  ['Audit & positioning', 'We map your audience, unit economics, existing assets and highest-intent channels.'],
  ['Creative & funnel build', 'Ad variations, video cutdowns, copy and conversion-focused landing experiences produced on brand.'],
  ['Launch & optimise', 'Campaigns go live with clean tracking, structured A/B tests and disciplined budget pacing.'],
  ['Scale what converts', 'Double down on winning audiences and creatives while feeding qualified demand straight to sales.'],
]

export function MediaPage() {
  return (
    <>
      <PageMeta page="media" />
      <section className="container hero grid-2">
        <div className="stack stack-lg">
          <Breadcrumbs items={pages.media.crumbs} />
          <p className="kicker">
            <span className="mark">STAUG</span> · <span className="mark">M</span>edia &amp; <span className="mark">D</span>igital <span className="mark">M</span>arketing
          </p>
          <h1 className="display display-xl">
            Digital marketing built for <em>measurable demand.</em>
          </h1>
          <p className="lede measure-sm">
            Performance campaigns, SEO, social storytelling and conversion-focused creatives — turning attention into qualified buyers, booked walkthroughs and sustained brand growth.
          </p>
          <div className="cluster">
            <Button to="/media#cta">Start a campaign</Button>
            <Button to="/media#tracks" variant="ghost">Explore services</Button>
          </div>
        </div>
        <HeroMedia />
      </section>

      <section className="band">
        <div className="container section stack stack-lg">
          <div className="split">
            <div className="stack stack-sm measure">
              <p className="eyebrow">Full-funnel capabilities</p>
              <h2 className="display display-lg">Attention, creative and conversion under one roof.</h2>
            </div>
            <p className="body measure-sm">
              Every channel works harder when brand storytelling, 3D/digital twin visuals and performance media share one strategy.
            </p>
          </div>
          <div className="tile-grid">
            {capabilities.map((item) => (
              <article key={item.title} className="tile">
                {item.icon}
                <h3>{item.title}</h3>
                <p className="body" style={{ fontSize: 15 }}>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tracks" className="container section stack stack-lg">
        <div className="stack stack-sm measure">
          <p className="eyebrow">How we partner</p>
          <h2 className="display display-lg">From launch sprints to ongoing growth.</h2>
        </div>
        <div className="grid-cards">
          {tracks.map((track) => (
            <article key={track.title} className={track.featured ? 'article is-featured' : 'article'}>
              <p className="fine">{track.no}</p>
              <h3 className="serif-title">{track.title}</h3>
              <p className="mark" style={{ margin: 0 }}>{track.subtitle}</p>
              <p className="body">{track.body}</p>
              <ul className="points">
                {track.points.map((point) => (
                  <li key={point}><span className="diamond" aria-hidden="true">◆</span>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="container section stack stack-lg">
          <div className="stack stack-sm measure">
            <p className="eyebrow">How it works</p>
            <h2 className="display display-lg">From brief to qualified pipeline, in four steps.</h2>
          </div>
          <ol className="process">
            {steps.map(([title, body], index) => (
              <li key={title}>
                <span className="process-no">0{index + 1}</span>
                <h3 style={{ fontSize: 19 }}>{title}</h3>
                <p className="body">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="cta" className="paper">
        <div className="container-narrow section center-copy">
          <p className="eyebrow">For brands, developers and growth teams</p>
          <h2 className="display display-cta">
            Turn your presence into <em>predictable growth.</em>
          </h2>
          <p className="lede">
            Share your launch timeline or growth targets and we’ll propose a tailored media plan — standalone or paired with your Digital Twin.
          </p>
          <div className="cluster" style={{ justifyContent: 'center' }}>
            <Button href="mailto:business@staug.in" variant="ink">Plan your campaign</Button>
            <Button to="/spatial" variant="line">Explore Digital Twin</Button>
          </div>
        </div>
      </section>
      <ContactSection />
    </>
  )
}
