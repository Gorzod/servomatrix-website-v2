import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useRouter } from '@/lib/router'
import BrandMark from './BrandMark'
import ThemeToggle from './ui/theme-toggle'
import { EASE } from '@/lib/motion'

const links = [
  { to: '/services',     label: 'Services'     },
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/sectors',      label: 'Sectors'      },
  { to: '/about',        label: 'About'        },
  { to: '/contact',      label: 'Contact'      },
]

export default function Nav() {
  const { path } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Close mobile menu on route change
  useEffect(() => { setOpen(false) }, [path])

  const isActive = (to) => path === to || (to !== '/' && path.startsWith(to))

  return (
    <>
      <motion.header
        className={`site-header${scrolled ? ' is-scrolled' : ''}`}
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <div className="wrap nav">
          <Link to="/" className="brand" aria-label="Servomatrix home">
            <BrandMark />
            Servomatrix
          </Link>

          <nav aria-label="Primary">
            <ul className="nav-list">
              {links.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className={isActive(link.to) ? 'is-active' : ''}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-cta">
            <ThemeToggle />
            <Link to="/contact" className="btn btn-primary btn-sm">
              Start a project <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <button
              className="nav-toggle"
              type="button"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M2 5H16M2 13H16" />
              </svg>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            role="dialog"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE }}
          >
            <div className="wrap mobile-menu-head">
              <Link to="/" className="brand" onClick={() => setOpen(false)}>
                <BrandMark />
                Servomatrix
              </Link>
              <button
                className="nav-toggle"
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <svg viewBox="0 0 18 18" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 3L15 15M15 3L3 15" />
                </svg>
              </button>
            </div>
            <div className="wrap">
              <ul className="mobile-menu-list">
                {links.map((link, i) => (
                  <motion.li
                    key={link.to}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + i * 0.04, duration: 0.32, ease: EASE }}
                  >
                    <Link to={link.to} onClick={() => setOpen(false)}>
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mobile-menu-foot">
                <Link
                  to="/contact"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => setOpen(false)}
                >
                  Start a project <span className="arrow" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
