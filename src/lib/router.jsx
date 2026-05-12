import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const RouterCtx = createContext({ path: '/', query: {}, navigate: () => {} })

function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [pathPart, queryPart = ''] = raw.split('?')
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`
  const query = {}
  new URLSearchParams(queryPart).forEach((v, k) => { query[k] = v })
  return { path: path.toLowerCase(), query }
}

export function RouterProvider({ children }) {
  const [state, setState] = useState(parseHash)

  useEffect(() => {
    const onHashChange = () => {
      setState(parseHash())
      // Scroll to top on route change (unless an in-page anchor was provided after the path)
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
    }
    window.addEventListener('hashchange', onHashChange)
    // Normalise empty hash → /
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/')
      setState(parseHash())
    }
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  const navigate = useCallback((to) => {
    const target = to.startsWith('#') ? to : `#${to.startsWith('/') ? to : '/' + to}`
    if (target === window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.location.hash = target.replace(/^#/, '')
    }
  }, [])

  return (
    <RouterCtx.Provider value={{ ...state, navigate }}>
      {children}
    </RouterCtx.Provider>
  )
}

export function useRouter() {
  return useContext(RouterCtx)
}

/**
 * Link — renders an <a> with a hash href, and intercepts clicks to call navigate().
 * `to` is the path part (e.g. "/services" or "/contact?service=BMS")
 */
export function Link({ to, className = '', onClick, children, ...rest }) {
  const { navigate } = useRouter()
  const handleClick = (e) => {
    if (onClick) onClick(e)
    if (e.defaultPrevented) return
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return
    e.preventDefault()
    navigate(to)
  }
  return (
    <a href={`#${to.startsWith('/') ? to : '/' + to}`} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  )
}
