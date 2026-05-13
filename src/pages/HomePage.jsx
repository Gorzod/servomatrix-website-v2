import { motion } from 'framer-motion'
import { Link } from '@/lib/router'
import { EASE, fadeUp, staggerParent, staggerChild } from '@/lib/motion'
import {
  credstrip, services, capabilities, sectors, process, whyServomatrix,
} from '@/data/content'
import CTABand from '@/components/CTABand'
import IntegrationDiagram from '@/components/IntegrationDiagram'

const heroLineVariants = {
  hidden: { y: '110%' },
  visible: (i) => ({
    y: 0,
    transition: { duration: 0.72, delay: 0.2 + i * 0.12, ease: EASE },
  }),
}

const tickerItems = [
  'BACnet/IP', 'BACnet MS/TP', 'Modbus RTU', 'Modbus TCP', 'M-Bus', 'OPC UA',
  'DDC panels', 'PID tuning', 'Point-to-point', 'Witnessed sign-off',
  'NABERS-aligned reporting', 'Vendor-neutral integration',
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-grid-bg" />
        <div className="wrap">
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
          >
            BMS · BAS · Controls · Systems Integration
          </motion.p>

          <h1 className="hero-title">
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                style={{ display: 'block' }}
                custom={0}
                variants={heroLineVariants}
                initial="hidden"
                animate="visible"
              >
                Precision in Building
              </motion.span>
            </span>
            <span style={{ display: 'block', overflow: 'hidden' }}>
              <motion.span
                style={{ display: 'block' }}
                className="ink-muted"
                custom={1}
                variants={heroLineVariants}
                initial="hidden"
                animate="visible"
              >
                Automation.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
          >
            Engineer-led BMS, BAS, and controls delivery — panel design, programming, integration,
            and commissioning for contractors, consultants, developers, and facility teams.
          </motion.p>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.85, ease: EASE }}
          >
            <Link to="/contact" className="btn btn-primary">
              Start a project <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link to="/capabilities" className="btn btn-outline">View capabilities</Link>
          </motion.div>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0, ease: EASE }}
          >
            <div className="hero-meta-item">
              Discipline
              <strong>Building controls engineering, end to end.</strong>
            </div>
            <div className="hero-meta-item">
              Posture
              <strong>Vendor-neutral. Engineer-led. Documented.</strong>
            </div>
            <div className="hero-meta-item">
              Location
              <strong>Melbourne · Working across AU.</strong>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...tickerItems, ...tickerItems].map((it, i) => (
            <span key={i}>
              {it}
              <span className="sep" style={{ marginLeft: 16 }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* CREDIBILITY STRIP */}
      <section className="credstrip" aria-label="Capability summary">
        <div className="wrap">
          <motion.div
            className="credstrip-grid"
            variants={staggerParent}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: '-80px' }}
          >
            {credstrip.map((item, i) => (
              <motion.div key={item.num} className="credstrip-item" variants={staggerChild}>
                <span className="credstrip-num" style={{ '--i': i }}>{item.num}</span>
                <span className="credstrip-label">{item.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* POSITIONING */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>01 / Positioning</motion.p>
            <motion.h2 className="section-title" {...fadeUp(0.05)}>A controls engineering practice.</motion.h2>
          </div>
          <div className="two-col">
            <motion.div className="prose" {...fadeUp()}>
              <p>Servomatrix is a specialist building controls company. The discipline is narrow on purpose — BMS, BAS, HVAC controls, panel engineering, programming, integration, and commissioning — and the work is engineered, not improvised.</p>
              <p>Every project is led by an engineer, documented to a standard that survives handover, and commissioned against a written sequence of operation. The result is a building that performs the way it was designed to, not just one that powers on.</p>
              <p><Link to="/about" className="text-link">About Servomatrix <span aria-hidden="true">→</span></Link></p>
            </motion.div>
            <motion.div className="prose" {...fadeUp(0.1)}>
              <p className="quote">A BMS is software, hardware, network, and field instrumentation working as a single system. We treat it that way — from point list to commissioning report.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>02 / Services</motion.p>
            <div>
              <motion.h2 className="section-title" {...fadeUp(0.05)}>Engineered scope, named deliverables.</motion.h2>
              <motion.p className="section-lede" {...fadeUp(0.1)}>
                Ten services, each with a defined scope, defined outputs, and a named lead engineer accountable from brief to handover.
              </motion.p>
            </div>
          </div>

          <motion.div
            className="services-grid"
            variants={staggerParent}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: '-80px' }}
          >
            {services.map(svc => (
              <motion.div key={svc.id} variants={staggerChild}>
                <Link to={`/services#${svc.id}`} className="service-card">
                  <span className="svc-num">{svc.num}</span>
                  <h3>{svc.title}</h3>
                  <p>{svc.short}</p>
                  <span className="svc-link">Read scope <span className="arrow" aria-hidden="true">→</span></span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>03 / Capabilities</motion.p>
            <div>
              <motion.h2 className="section-title" {...fadeUp(0.05)}>Engineering depth, not just product supply.</motion.h2>
              <motion.p className="section-lede" {...fadeUp(0.1)}>
                Servomatrix works at every layer of a controls system — from field devices and panel architecture to controller programming, supervisory integration, and dashboard delivery.
              </motion.p>
            </div>
          </div>

          <motion.div
            className="caps"
            variants={staggerParent}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: '-80px' }}
          >
            {capabilities.map(cap => (
              <motion.div key={cap.num} className="cap" variants={staggerChild}>
                <div className="cap-head">
                  <h3>{cap.title}</h3>
                  <span className="cap-num">{cap.num}</span>
                </div>
                <p>{cap.body}</p>
                <div className="tags">
                  {cap.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* INTEGRATION */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>04 / Integration</motion.p>
            <motion.h2 className="section-title" {...fadeUp(0.05)}>Integration done at the point level.</motion.h2>
          </div>
          <div className="integration">
            <motion.div className="prose" {...fadeUp()}>
              <p>Integration is the part of a BMS project that most often fails quietly. Servomatrix treats it as engineering work — with documented point mappings, tested protocol behaviour, named gateways, and commissioning evidence.</p>
              <p>Supported protocols include BACnet/IP, BACnet MS/TP, Modbus RTU, Modbus TCP, M-Bus, and OPC UA where the project requires it.</p>
              <p><Link to="/capabilities" className="text-link">See integration scope <span aria-hidden="true">→</span></Link></p>
            </motion.div>
            <IntegrationDiagram />
          </div>
        </div>
      </section>

      {/* SECTORS */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>05 / Sectors</motion.p>
            <div>
              <motion.h2 className="section-title" {...fadeUp(0.05)}>Built for serious project teams.</motion.h2>
              <motion.p className="section-lede" {...fadeUp(0.1)}>
                Servomatrix works with the people responsible for the building working — contractors who carry the program, consultants who carry the design, developers who carry the handover, and facility teams who carry the rest of its life.
              </motion.p>
            </div>
          </div>

          <motion.div
            className="sectors-grid"
            variants={staggerParent}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: '-80px' }}
          >
            {sectors.map(s => (
              <motion.div key={s.num} className="sector" variants={staggerChild}>
                <span className="sec-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.short}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>06 / Process</motion.p>
            <div>
              <motion.h2 className="section-title" {...fadeUp(0.05)}>A defined path from brief to handover.</motion.h2>
              <motion.p className="section-lede" {...fadeUp(0.1)}>
                Six steps. Named deliverables. A lead engineer accountable at each one.
              </motion.p>
            </div>
          </div>

          <motion.div
            className="process"
            variants={staggerParent}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: '-80px' }}
          >
            {process.map(step => (
              <motion.div key={step.num} className="step" variants={staggerChild}>
                <span className="step-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <ul>{step.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>07 / Why Servomatrix</motion.p>
            <motion.h2 className="section-title" {...fadeUp(0.05)}>Why teams work with us.</motion.h2>
          </div>
          <motion.div
            className="why-grid"
            variants={staggerParent}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: '-80px' }}
          >
            {whyServomatrix.map(w => (
              <motion.div key={w.num} className="why" variants={staggerChild}>
                <span className="why-num">{w.num}</span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTABand />
    </>
  )
}
