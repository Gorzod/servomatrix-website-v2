import { AnimatePresence, motion } from 'framer-motion'
import { useRouter } from '@/lib/router'
import { pageEnter } from '@/lib/motion'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import HomePage from '@/pages/HomePage'
import ServicesPage from '@/pages/ServicesPage'
import CapabilitiesPage from '@/pages/CapabilitiesPage'
import SectorsPage from '@/pages/SectorsPage'
import AboutPage from '@/pages/AboutPage'
import ContactPage from '@/pages/ContactPage'
import PrivacyPage from '@/pages/PrivacyPage'
import NotFoundPage from '@/pages/NotFoundPage'

function resolvePage(path) {
  if (path === '/' || path === '')      return { key: 'home',         Component: HomePage         }
  if (path.startsWith('/services'))     return { key: 'services',     Component: ServicesPage     }
  if (path.startsWith('/capabilities')) return { key: 'capabilities', Component: CapabilitiesPage }
  if (path.startsWith('/sectors'))      return { key: 'sectors',      Component: SectorsPage      }
  if (path.startsWith('/about'))        return { key: 'about',        Component: AboutPage        }
  if (path.startsWith('/contact'))      return { key: 'contact',      Component: ContactPage      }
  if (path.startsWith('/privacy'))      return { key: 'privacy',      Component: PrivacyPage      }
  return { key: '404', Component: NotFoundPage }
}

export default function App() {
  const { path } = useRouter()
  const { key, Component } = resolvePage(path)

  return (
    <>
      <Nav />
      <main id="content">
        <AnimatePresence mode="wait">
          <motion.div key={key} {...pageEnter}>
            <Component />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </>
  )
}
