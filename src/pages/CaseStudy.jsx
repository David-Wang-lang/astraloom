import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Clock, Users } from 'lucide-react'
import { CoverMedia, usePageTitle } from '../components/ui'
import { findOffering } from '../data/services'
import { caseStudies } from '../data/work'
import { CaseCard } from './Work'
import NotFound from './NotFound'

export default function CaseStudy() {
  const { slug } = useParams()
  const study = caseStudies.find((c) => c.slug === slug)
  usePageTitle(study ? study.title : 'Not found')

  if (!study) return <NotFound />

  const more = [
    ...caseStudies.filter((item) => item.slug !== slug && item.category === study.category),
    ...caseStudies.filter((item) => item.slug !== slug && item.category !== study.category),
  ].slice(0, 3)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link to="/work" className="link-arrow back-link">
            <ArrowLeft size={14} /> All work
          </Link>
          <p className="eyebrow">{study.example ? 'Example' : study.label}</p>
          <h1 className="h1">{study.title}</h1>
          <p className="lead">{study.summary}</p>
          {study.example ? (
            <p className="case-client">Not a client project</p>
          ) : (
            study.client && <p className="case-client">{study.client}</p>
          )}
          <ServiceLinks study={study} />
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <div
            className={
              study.video
                ? `case-banner case-banner--video${study.portrait ? ' case-banner--portrait' : ''}`
                : 'case-banner'
            }
            style={{ background: study.gradient }}
          >
            <CoverMedia
              image={study.image}
              imageAlt={study.imageAlt || `${study.title} project`}
              video={study.video}
              controls={Boolean(study.video)}
            />
          </div>
          <div className="case-meta">
            {study.duration && (
              <span className="case-meta__item">
                <Clock size={15} aria-hidden="true" /> {study.duration}
              </span>
            )}
            {study.teamSize && (
              <span className="case-meta__item">
                <Users size={15} aria-hidden="true" /> {study.teamSize} people
              </span>
            )}
            {study.tech?.length > 0 && (
              <ul className="chips case-meta__tech" aria-label="Technologies">
                {study.tech.map((t) => (
                  <li key={t} className="chip">{t}</li>
                ))}
              </ul>
            )}
            {study.category === 'technology' && study.liveUrl && (
              <a className="link-arrow case-meta__live" href={study.liveUrl} target="_blank" rel="noreferrer">
                View live <ArrowUpRight size={14} />
              </a>
            )}
          </div>
          {!study.example && (
            <div className="case-body">
              <div>
                <h2 className="h3">The problem</h2>
                <p>{study.problem}</p>
              </div>
              <div>
                <h2 className="h3">What we built</h2>
                <p>{study.built}</p>
              </div>
              <div>
                <h2 className="h3">The result</h2>
                <p>{study.result}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="h2 section-title">More work</h2>
          <div className="grid grid--3">
            {more.map((s) => (
              <CaseCard key={s.slug} study={s} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

function ServiceLinks({ study }) {
  const related = (study.offerings || []).map((id) => findOffering(id)).filter(Boolean)
  if (related.length === 0) return null

  return (
    <ul className="chips service-links" aria-label="Related services">
      {related.map(({ service, offering }) => (
        <li key={offering.id}>
          <Link className="chip" to={`/services/${service.id}#${offering.id}`}>
            {offering.title}
          </Link>
        </li>
      ))}
    </ul>
  )
}
