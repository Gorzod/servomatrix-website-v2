import { motion } from 'framer-motion'
import { Link } from '@/lib/router'
import { fadeUp } from '@/lib/motion'

export default function NotFoundPage() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <motion.p className="eyebrow" {...fadeUp()}>404 · Page not found</motion.p>
        <motion.h1 {...fadeUp(0.05)}>This page isn’t on the schedule.</motion.h1>
        <motion.p className="lede" {...fadeUp(0.1)}>
          The page you requested doesn’t exist, or has been moved. From here you can return home or jump to the work.
        </motion.p>

        <motion.div
          style={{ display: 'flex', gap: 'var(--space-2)', marginTop: 'var(--space-4)', flexWrap: 'wrap' }}
          {...fadeUp(0.15)}
        >
          <Link to="/" className="btn btn-primary">Return home <span className="arrow" aria-hidden="true">→</span></Link>
          <Link to="/services" className="btn btn-outline">View services</Link>
          <Link to="/contact" className="btn btn-ghost">Start a project</Link>
        </motion.div>
      </div>
    </section>
  )
}
