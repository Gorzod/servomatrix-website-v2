import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/motion'

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <motion.p className="eyebrow" {...fadeUp()}>Privacy</motion.p>
          <motion.h1 {...fadeUp(0.05)}>Privacy policy.</motion.h1>
          <motion.p className="lede" {...fadeUp(0.1)}>
            What Servomatrix collects, why, and what we do with it.
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <motion.div className="longform" {...fadeUp()}>
            <p>This page describes how Servomatrix handles personal information collected through the website and during the course of a project engagement.</p>

            <h2>What we collect</h2>
            <p>Contact details (name, company, role, email, phone, and project location) submitted through the inquiry form on this site. Project-related correspondence sent to <a href="mailto:engineering@servomatrix.com">engineering@servomatrix.com</a>.</p>

            <h2>Why we collect it</h2>
            <p>To respond to your inquiry, scope your project, and — if we work together — to deliver the agreed engineering services. We do not use submitted details for marketing, and we do not sell, rent, or share contact data with third parties.</p>

            <h2>How long we keep it</h2>
            <p>Inquiry data is retained for the duration required to respond and, where a project proceeds, for the duration of the engagement plus a reasonable archival period for warranty and as-built reference. Inquiries that do not proceed are routinely purged.</p>

            <h2>Form submissions</h2>
            <p>The inquiry form is submitted via Web3Forms, which routes the submission to our engineering inbox. Web3Forms processes the submission solely to deliver it; refer to their privacy policy for their handling.</p>

            <h2>Cookies &amp; analytics</h2>
            <p>This site does not currently set tracking cookies. A theme preference (light or dark) is stored locally in your browser to remember your choice between visits.</p>

            <h2>Your choices</h2>
            <p>You can request access to, correction of, or deletion of the personal data we hold about you by emailing <a href="mailto:engineering@servomatrix.com">engineering@servomatrix.com</a>.</p>

            <h2>Changes</h2>
            <p>This policy may be updated as the company evolves. Material changes will be noted in the footer version stamp.</p>
          </motion.div>
        </div>
      </section>
    </>
  )
}
