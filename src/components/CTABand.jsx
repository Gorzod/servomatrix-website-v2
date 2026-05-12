import { motion } from 'framer-motion'
import { Link } from '@/lib/router'
import { EASE } from '@/lib/motion'

export default function CTABand({
  eyebrow = 'Start a project',
  title = 'Project at design, tender, or commissioning stage?',
  body = 'Send the scope. A lead engineer will review it and respond within one business day.',
}) {
  return (
    <motion.section
      className="cta-band"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      <div className="wrap">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {eyebrow}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.05, ease: EASE }}
        >
          {title}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        >
          {body}
        </motion.p>
        <motion.div
          className="btn-row"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
        >
          <Link to="/contact" className="btn btn-primary">
            Start a project <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <a className="btn btn-outline" href="mailto:engineering@servomatrix.com">
            Email the engineering team
          </a>
        </motion.div>
      </div>
    </motion.section>
  )
}
