import { motion } from 'framer-motion'
import { fadeUp, staggerParent, staggerChild } from '@/lib/motion'
import { principles } from '@/data/content'
import CTABand from '@/components/CTABand'

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <motion.p className="eyebrow" {...fadeUp()}>About</motion.p>
          <motion.h1 {...fadeUp(0.05)}>A controls engineering practice, narrow by design.</motion.h1>
          <motion.p className="lede" {...fadeUp(0.1)}>
            Servomatrix exists because building controls is its own discipline — and treating it as anything less is the reason so many projects underperform after handover. The company is built to do this work properly, on every project, every time.
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="two-col">
            <motion.div className="prose" {...fadeUp()}>
              <p>Building management and automation systems sit at the intersection of mechanical engineering, electrical engineering, software, and field instrumentation. Done well, a BMS is invisible — buildings just perform. Done casually, it produces years of operational friction the asset owner inherits.</p>
              <p>Servomatrix is built to do this work as engineering: scoped against the design intent, documented against a written sequence of operation, integrated at the point level, and commissioned with evidence — not closing-day promises.</p>
              <p>The company operates from Melbourne and works with contractors, consultants, developers, and facility teams across Australia.</p>
            </motion.div>
            <motion.div className="prose" {...fadeUp(0.1)}>
              <p className="quote">
                A new firm cannot fake a portfolio. But it can demonstrate engineering culture from the first project. That’s the bet Servomatrix is built on.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>01 / Founder</motion.p>
            <motion.h2 className="section-title" {...fadeUp(0.05)}>Engineer-led, with a name on the door.</motion.h2>
          </div>

          <div className="founder">
            <motion.div
              className="founder-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="founder-portrait" role="img" aria-label="Founder portrait placeholder">
                <svg viewBox="0 0 200 250" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  <rect width="200" height="250" fill="var(--surface-3)" />
                  <circle cx="100" cy="100" r="34" fill="none" stroke="var(--muted-2)" strokeWidth="1.2" />
                  <path d="M50 220 Q100 160 150 220" fill="none" stroke="var(--muted-2)" strokeWidth="1.2" />
                </svg>
                <span className="mono-mark">FOUNDER / PORTRAIT</span>
              </div>
              <h3>[Founder name]</h3>
              <p className="role">Founder · Lead Controls Engineer</p>
              <p className="bio">[Short technical bio — years in BMS/BAS, sectors worked, protocols and platforms experienced, controls philosophy.]</p>
              <a className="text-link" href="https://www.linkedin.com/company/servomatrix" rel="noopener" target="_blank">
                LinkedIn <span aria-hidden="true">→</span>
              </a>
            </motion.div>

            <motion.div className="prose" {...fadeUp(0.1)}>
              <p>Servomatrix is founded by a controls engineer with hands-on experience across commercial, healthcare, hospitality, and industrial projects — at every stage from design review to commissioning sign-off.</p>
              <p>The company’s structure reflects that experience: every project has a named lead engineer, deliverables are produced by engineers (not subcontracted), and commissioning is performed by the same people who designed the system. The accountability chain doesn’t break between scope and handover.</p>
              <p>The model is deliberately small at launch — capacity is scaled by adding engineers, not by sub-contracting depth.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>02 / Operating principles</motion.p>
            <motion.h2 className="section-title" {...fadeUp(0.05)}>How the company actually works.</motion.h2>
          </div>

          <motion.ul
            className="principles"
            variants={staggerParent}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: '-80px' }}
          >
            {principles.map(p => (
              <motion.li key={p.title} variants={staggerChild}>
                <h4>{p.title}</h4>
                <p>{p.body}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="two-col">
            <div>
              <motion.p className="eyebrow" style={{ marginBottom: 'var(--space-2)' }} {...fadeUp()}>03 / Honest disclosure</motion.p>
              <motion.h2 className="section-title" style={{ fontSize: 'clamp(24px, 2.4vw, 32px)' }} {...fadeUp(0.05)}>
                What we don’t claim.
              </motion.h2>
            </div>
            <motion.div className="prose" {...fadeUp(0.1)}>
              <p>Servomatrix is a new company. We don’t claim a hundred completed projects, a roster of marquee clients, or twenty-four-hour support staffed by people who don’t exist. Those claims, made on launch, would tell anyone serious in the industry that we aren’t.</p>
              <p>What we do claim is engineering discipline from project one: a named engineer accountable for the work, documentation produced before site, integration done at the point level, and commissioning evidenced rather than assumed. That’s defensible. The portfolio will follow.</p>
            </motion.div>
          </div>
        </div>
      </section>

      <CTABand title="Talk to the engineer who’d lead the project." />
    </>
  )
}
