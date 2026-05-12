import { motion } from 'framer-motion'
import { fadeUp, staggerParent, staggerChild } from '@/lib/motion'
import { capabilities, commissioningSteps } from '@/data/content'
import CTABand from '@/components/CTABand'
import IntegrationDiagram from '@/components/IntegrationDiagram'

export default function CapabilitiesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <motion.p className="eyebrow" {...fadeUp()}>Capabilities</motion.p>
          <motion.h1 {...fadeUp(0.05)}>Engineering depth, layer by layer.</motion.h1>
          <motion.p className="lede" {...fadeUp(0.1)}>
            Servomatrix works across the entire controls stack — from the sensor on a duct to the dashboard on an asset owner’s screen. Below is the capability set, by family, with the named technologies and methods used at each layer.
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>A / Stack</motion.p>
            <motion.h2 className="section-title" {...fadeUp(0.05)}>Capability families.</motion.h2>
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

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>B / Integration</motion.p>
            <motion.h2 className="section-title" {...fadeUp(0.05)}>A vendor-neutral integration philosophy.</motion.h2>
          </div>

          <div className="integration">
            <motion.div className="prose" {...fadeUp()}>
              <p>The point of a BMS is to make a building behave like one system. That requires integration discipline — at the point level, not at the marketing level.</p>
              <p>Servomatrix specifies integrations by named point, named protocol, and named gateway. Mappings are documented before they are built, tested before they are commissioned, and recorded in the as-built pack so the facility team can find them ten years from now.</p>
              <p>The result is a building where chiller status, generator alarms, lift faults, lighting overrides, fire indication, and tenant metering all read on the same supervisor — with one operator, not five.</p>
            </motion.div>
            <IntegrationDiagram />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <motion.p className="eyebrow" {...fadeUp()}>C / Commissioning</motion.p>
            <motion.h2 className="section-title" {...fadeUp(0.05)}>Commissioning is engineering, not a snag list.</motion.h2>
          </div>

          <div className="two-col">
            <motion.div className="prose" {...fadeUp()}>
              <p>Commissioning is the part of a controls project where buildings either start performing or quietly don’t. Most projects treat it as a closing checklist. Servomatrix treats it as the discipline that decides whether the rest of the work was worth it.</p>
              <p>Every commissioning scope begins with a written commissioning plan, points are verified individually before any loop is tuned, sequences are exercised against their written intent, and the final report is signed by the engineer who did the work — not a project manager who watched.</p>
            </motion.div>

            <motion.ul
              className="principles"
              variants={staggerParent}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, margin: '-80px' }}
            >
              {commissioningSteps.map(s => (
                <motion.li key={s.title} variants={staggerChild}>
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </section>

      <CTABand
        title="Need this capability set on a live project?"
        body="Send the scope. A lead engineer will review it and respond within one business day."
      />
    </>
  )
}
