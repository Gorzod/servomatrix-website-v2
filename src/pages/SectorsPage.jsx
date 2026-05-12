import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/motion'
import { sectors } from '@/data/content'
import CTABand from '@/components/CTABand'

export default function SectorsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <motion.p className="eyebrow" {...fadeUp()}>Sectors</motion.p>
          <motion.h1 {...fadeUp(0.05)}>Sector literacy is part of the engineering.</motion.h1>
          <motion.p className="lede" {...fadeUp(0.1)}>
            Controls engineering looks different in a theatre suite than it does in a hotel back-of-house. Servomatrix calibrates the discipline to the sector — its operational reality, its compliance context, and the people who run the building once handover is over.
          </motion.p>
        </div>
      </section>

      <div className="wrap">
        {sectors.map(s => (
          <motion.article
            key={s.num}
            className="sector-detail"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sector-detail-num">{s.num}</div>
            <div>
              <h3>{s.title}</h3>
              <p>{s.long}</p>
              <div className="concerns">
                {s.concerns.map(c => <span key={c} className="tag">{c}</span>)}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <CTABand
        title="Your sector. Your project. Same engineering discipline."
        body="Send the brief. A lead engineer will review it and respond within one business day."
      />
    </>
  )
}
