import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { site } from '../site'

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduce(media.matches)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])
  return reduce
}

export function CoverMedia({ image, imageAlt = '', video, controls = false }) {
  const reduce = usePrefersReducedMotion()
  if (video) {
    const play = !reduce
    return (
      <video
        src={video}
        poster={image || undefined}
        muted
        loop={play}
        playsInline
        autoPlay={play}
        controls={controls || !play}
        preload="metadata"
        aria-label={imageAlt || undefined}
      />
    )
  }
  if (!image) return null
  return <img src={image} alt={imageAlt} />
}

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ${site.name}` : `${site.name} · Expertise Without Boundaries`
  }, [title])
}

export function PageHero({ eyebrow, title, lead, children }) {
  return (
    <section className="page-hero">
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="h1">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}

export function SectionHead({ eyebrow, title, lead, action }) {
  return (
    <div className="section-head">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="h2">{title}</h2>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {action}
    </div>
  )
}

export function Checklist({ items }) {
  return (
    <ul className="checklist">
      {items.map((item) => (
        <li key={item}>
          <Check size={15} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
