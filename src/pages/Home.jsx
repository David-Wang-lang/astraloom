import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CoverMedia, SectionHead, usePageTitle } from '../components/ui'
import HeroBackdrop from '../components/HeroBackdrop'
import { homeServiceIds, services } from '../data/services'
import { homeFeatured } from '../data/work'

const explore = [
  { title: 'How we work', text: 'Four clear stages from discovery to launch, with regular demos.', to: '/process', link: 'See the process' },
  { title: 'Our work', text: 'Selected projects across web, mobile, 3D, and civil.', to: '/work', link: 'View case studies' },
  { title: 'Meet the team', text: 'The engineers, designers, and strategists behind AstraLoom.', to: '/about', link: 'About us' },
  { title: 'Join us', text: 'Remote roles for developers who want to grow with real client work.', to: '/join', link: 'See open roles', highlight: true },
]

export default function Home() {
  usePageTitle()
  const highlighted = homeServiceIds.map((id) => services.find((s) => s.id === id))
  const [activeSlug, setActiveSlug] = useState(homeFeatured[0]?.slug)
  const active = homeFeatured.find((study) => study.slug === activeSlug) || homeFeatured[0]

  return (
    <>
      <section className="hero">
        <HeroBackdrop />
        <div className="container">
          <p className="eyebrow">Expertise without boundaries · Metro Manila</p>
          <h1 className="h1">
            Transforming Ideas into <span className="text-gradient">Digital Reality</span>
          </h1>
          <p className="lead">
            AstraLoom builds web and mobile products, 3D, and civil and architecture work.
          </p>
          <div className="btn-row">
            <Link to="/contact" className="btn btn--primary btn--lg">
              Start a Project <ArrowRight size={18} />
            </Link>
            <Link to="/work" className="btn btn--outline btn--lg">
              View Portfolio
            </Link>
          </div>
          <p className="hero__meta">Software &amp; technology · Digital arts &amp; media · Civil &amp; technical design</p>
          {active && (
            <div className="hero-stage">
              <Link className="hero-stage__frame" to={`/work/${active.slug}`} aria-label={active.title}>
                <CoverMedia key={active.slug} video={active.video} imageAlt={active.imageAlt} />
              </Link>
              <div className="hero-stage__bar">
                <div>
                  <p className="hero-stage__label">{active.label}</p>
                  <p className="hero-stage__title">{active.title}</p>
                </div>
                <Link to={`/work/${active.slug}`} className="link-arrow">
                  Read case study <ArrowRight size={14} />
                </Link>
              </div>
              <div className="hero-stage__reel" role="group" aria-label="Films">
                {homeFeatured.map((study) => (
                  <button
                    key={study.slug}
                    type="button"
                    className={study.slug === active.slug ? 'is-active' : undefined}
                    aria-pressed={study.slug === active.slug}
                    onClick={() => setActiveSlug(study.slug)}
                  >
                    <CoverMedia video={study.video} />
                    <span>{study.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Our capabilities"
            title="Three disciplines. One reliable partner."
            action={
              <Link to="/services" className="link-arrow">
                All services <ArrowRight size={16} />
              </Link>
            }
          />
          <div className="grid grid--3">
            {highlighted.map(({ id, title, summary, image, imageAlt }) => (
              <Link key={id} to={`/services/${id}`} className="card card--link case-card">
                <div className="case-card__media">
                  <img src={image} alt={imageAlt} />
                </div>
                <div className="case-card__body">
                  <h3>{title}</h3>
                  <p>{summary}</p>
                  <span className="link-arrow card__foot">
                    Explore services <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--glow">
        <div className="container">
          <SectionHead title="Get to know AstraLoom" />
          <div className="grid grid--4">
            {explore.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`card card--link${item.highlight ? ' card--highlight' : ''}`}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="card__foot link-arrow">
                  {item.link} <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
