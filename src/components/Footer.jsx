import { motion } from 'framer-motion'
import { Link } from '@/lib/router'
import BrandMark from './BrandMark'

const siteLinks = [
  { to: '/services',     label: 'Services'     },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/sectors',      label: 'Sectors'      },
  { to: '/about',        label: 'About'        },
  { to: '/contact',      label: 'Contact'      },
]

export default function Footer() {
  return (
    <motion.footer
      className="site-footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6 }}
    >
      <div className="wrap">
        <div className="footer-grid">

          <div className="footer-brand">
            <Link to="/" className="brand">
              <BrandMark />
              Servomatrix
            </Link>
            <p>Precision in Building Automation — BMS · BAS · Controls · Systems Integration.</p>
          </div>

          <div className="footer-col">
            <h4>Site</h4>
            <ul>
              {siteLinks.map(l => (
                <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:engineering@servomatrix.com">engineering@servomatrix.com</a></li>
              <li><a href="tel:+61300000000">+61 3 0000 0000</a></li>
              <li>Melbourne, Australia</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="https://www.linkedin.com/company/servomatrix" rel="noopener" target="_blank">LinkedIn</a></li>
              <li><Link to="/privacy">Privacy</Link></li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Servomatrix · ABN [number]</span>
          <span>v2.0 / Built in Melbourne</span>
        </div>
      </div>
    </motion.footer>
  )
}
