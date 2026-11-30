import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CoverMedia, PageHero, SectionHead, usePageTitle } from '../components/ui'
import { findOffering } from '../data/services'
import { caseStudies, categories, industries, studiesForCategory, studiesForOffering } from '../data/work'

export function CaseCard({ study }) {
  return (
    <Link to={`/work/${study.slug}`} className="card card--link case-card">
      <div
        className={study.portrait ? 'case-card__media case-card__media--portrait' : 'case-card__media'}
        style={{ background: study.gradient }}
      >
        <CoverMedia image={study.image} video={study.video} />
        <span className="tag tag--overlay">{study.label}</span>
      </div>
      <div className="case-card__body">
        {study.example ? (
          <p className="case-card__client">Example</p>
        ) : (
          study.client && <p className="case-card__client">{study.client}</p>
        )}
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        <span className="card__foot link-arrow">
          Read case study <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  )
}

export default function Work() {
  usePageTitle('Work')
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')
  const offeringParam = searchParams.get('offering')
  const activeOffering = offeringParam ? findOffering(offeringParam) : null
  const filter = categories.some((c) => c.id === categoryParam) ? categoryParam : 'all'
  const shown = activeOffering
    ? studiesForOffering(activeOffering.offering.id)
    : filter === 'all'
      ? caseStudies
      : studiesForCategory(filter)

  function selectCategory(id) {
    setSearchParams(id === 'all' ? {} : { category: id })
  }

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title={
          activeOffering
            ? activeOffering.offering.title
            : filter === 'technology'
              ? 'Software & Technology'
              : filter === 'creative'
                ? 'Digital Arts & Media'
                : filter === 'engineering'
                  ? 'Civil & Technical Design'
                  : 'Selected work'
        }
        lead={
          activeOffering
            ? `Projects related to ${activeOffering.offering.title}.`
            : filter === 'creative'
              ? 'Modeling, motion, animation, characters, and CGI.'
              : filter === 'engineering'
                ? 'Drawings, models, and visualization. Not a licensed engineering sign-off.'
                : filter === 'technology'
                  ? 'Sites, apps, and platforms we have designed and shipped.'
                  : 'Software and technology, digital arts and media, and civil and technical design.'
        }
      >
        <div className="chips filter-row" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip chip--button"
              aria-pressed={!activeOffering && filter === c.id}
              onClick={() => selectCategory(c.id)}
            >
              {c.label}
            </button>
          ))}
          {activeOffering && (
            <button
              type="button"
              className="chip chip--button"
              aria-pressed="true"
              onClick={() => selectCategory(activeOffering.service.id)}
            >
              {activeOffering.offering.title}
            </button>
          )}
        </div>
        {activeOffering && (
          <p className="filter-note">
            <Link to={`/services/${activeOffering.service.id}#${activeOffering.offering.id}`}>
              Back to {activeOffering.offering.title}
            </Link>
          </p>
        )}
      </PageHero>

      <section className="section section--flush-top">
        <div className="container">
          {shown.length > 0 ? (
            <div className="grid grid--3">
              {shown.map((study) => (
                <CaseCard key={study.slug} study={study} />
              ))}
            </div>
          ) : (
            <p className="empty-note">No case studies in this category yet.</p>
          )}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Industries" title="Where we build" />
          <ul className="industry-grid">
            {industries.map((name) => (
              <li key={name} className="card industry">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
