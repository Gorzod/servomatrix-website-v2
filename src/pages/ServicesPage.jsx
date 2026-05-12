import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from '@/lib/router'
import { fadeUp } from '@/lib/motion'
import { services } from '@/data/content'
import CTABand from '@/components/CTABand'

export default function ServicesPage() {
  // Handle hash anchor on initial mount (e.g. /services#hvac)
  useEffect(() => {
    const raw = window.location.hash
    // Hash router uses #/services#anchor — extract second hash
    const secondHashIndex = raw.indexOf('#', 1)
    if (secondHashIndex > -1) {
      const anchor = raw.slice(secondHashIndex + 1)
      const el = document.getElementById(anchor)
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
    }
  }, [])

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <motion.p className="eyebrow" {...fadeUp()}>Services</motion.p>
          <motion.h1 {...fadeUp(0.05)}>Ten services. Defined scope. Named deliverables.</motion.h1>
          <motion.p className="lede" {...fadeUp(0.1)}>
            Each service is scoped, documented, and led by an engineer accountable from brief to handover. The list below names what’s delivered — not what’s promised.
          </motion.p>
        </div>
      </section>

      <div className="wrap">
        {services.map(svc => (
          <motion.article
            key={svc.id}
            id={svc.id}
            className="svc-detail"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="svc-detail-num">{svc.num}</div>
            <div>
              <h2>{svc.title}</h2>
              <p className="svc-sub">{svc.long}</p>
              <p className="svc-sub svc-pain">
                <strong>Pain solved:</strong> {svc.pain}
              </p>
              <Link
                to={`/contact?service=${encodeURIComponent(svc.contactKey)}`}
                className="btn btn-outline btn-sm"
              >
                Discuss a project scope <span className="arrow" aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="svc-deliv">
              <h4>Deliverables</h4>
              <ul>{svc.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
            </div>
          </motion.article>
        ))}
      </div>

      <CTABand
        title="One of these scopes match your project?"
        body="Send the brief. A lead engineer will review it and respond within one business day."
      />
    </>
  )
}
