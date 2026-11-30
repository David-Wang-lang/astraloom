import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { CoverMedia, SectionHead, usePageTitle } from '../components/ui'
import { services } from '../data/services'
import { studiesForCategory, studiesForOffering } from '../data/work'
import { CaseCard } from './Work'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { discipline } = useParams()
  const service = services.find((s) => s.id === discipline)
  usePageTitle(service ? service.title : 'Not found')

  if (!service) return <NotFound />

  const others = services.filter((s) => s.id !== service.id)
  const related = studiesForCategory(service.id)

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <Link to="/services" className="link-arrow back-link">
            <ArrowLeft size={14} /> All services
          </Link>
          <p className="eyebrow">Services</p>
          <h1 className="h1">{service.title}</h1>
          <p className="lead">{service.description}</p>
          <Link to={`/work?category=${service.id}`} className="link-arrow hero-work-link">
            See {service.title.toLowerCase()} work <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <div className="grid grid--3">
            {service.offerings.map((offering) => (
              <article key={offering.id} id={offering.id} className="card case-card anchor-target">
                <div className="case-card__media">
                  <CoverMedia image={offering.image} imageAlt={offering.imageAlt} video={offering.video} />
                </div>
                <div className="case-card__body">
                  <h3>{offering.title}</h3>
                  <p>{offering.summary}</p>
                  <RelatedWork offeringId={offering.id} />
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row">
            {others.map((other) => (
              <Link key={other.id} to={`/services/${other.id}`} className="btn btn--outline">
                {other.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead
            eyebrow="Portfolio"
            title={`Work in ${service.title}`}
            lead={
              related.some((study) => study.example)
                ? 'Examples of this work. They are not client projects.'
                : undefined
            }
            action={
              <Link to={`/work?category=${service.id}`} className="link-arrow">
                All {service.title.toLowerCase()} work <ArrowRight size={16} />
              </Link>
            }
          />
          {related.length > 0 ? (
            <div className="grid grid--3">
              {related.map((study) => (
                <CaseCard key={study.slug} study={study} />
              ))}
            </div>
          ) : (
            <p className="empty-note">No published case studies in this discipline yet.</p>
          )}
        </div>
      </section>
    </>
  )
}

function RelatedWork({ offeringId }) {
  const related = studiesForOffering(offeringId)
  if (related.length === 0) return null
  const examples = related.every((study) => study.example)

  return (
    <div className="related-work">
      <p className="case-card__client">{examples ? 'Related examples' : 'Related projects'}</p>
      <div className="related-work__row">
        {related.slice(0, 8).map((study) => (
          <Link
            key={study.slug}
            to={`/work/${study.slug}`}
            className="related-work__thumb"
            aria-label={study.title}
          >
            {study.image ? (
              <img src={study.image} alt="" />
            ) : (
              <video src={study.video} muted playsInline preload="metadata" />
            )}
          </Link>
        ))}
      </div>
      <Link to={`/work?offering=${offeringId}`} className="link-arrow">
        See {related.length === 1 ? (examples ? 'this example' : 'this project') : examples ? 'these examples' : 'these projects'}{' '}
        <ArrowRight size={14} />
      </Link>
    </div>
  )
}
