import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { PageHero, SectionHead, usePageTitle } from '../components/ui'
import { engagements, faqs, services, tools } from '../data/services'

export default function Services() {
  usePageTitle('Services')

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Three disciplines. One reliable partner."
        lead="Pick a discipline to open every service in it, with a short description and a photo of the kind of work."
      >
        <div className="btn-row">
          <Link to="/process" className="btn btn--outline">
            See how we work
          </Link>
        </div>
      </PageHero>

      <section className="section section--flush-top">
        <div className="container">
          <div className="grid grid--3">
            {services.map(({ id, title, description, offerings }) => (
              <article key={id} id={id} className="card anchor-target">
                <h3>{title}</h3>
                <p>{description}</p>
                <ul className="checklist">
                  {offerings.map((offering) => (
                    <li key={offering.id}>
                      <Check size={15} aria-hidden="true" />
                      <Link to={`/services/${id}#${offering.id}`}>{offering.title}</Link>
                    </li>
                  ))}
                </ul>
                <Link to={`/services/${id}`} className="link-arrow card__foot">
                  See {title.toLowerCase()} in detail <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Ways to work with us" title="Pick the engagement that fits" />
          <div className="grid grid--3">
            {engagements.map((e) => (
              <article key={e.title} className={`card${e.highlight ? ' card--highlight' : ''}`}>
                <h3>{e.title}</h3>
                <p>{e.text}</p>
                <p className="card__note">{e.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Technology" title="Tools we use every day" />
          <ul className="chips" aria-label="Technologies">
            {tools.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--flush-top anchor-target" id="faq">
        <div className="container">
          <SectionHead eyebrow="FAQ" title="Questions we hear often" />
          <div className="grid grid--3">
            {faqs.map((f) => (
              <article key={f.q} className="card card--compact">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
