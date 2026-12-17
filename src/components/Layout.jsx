import { useEffect, useState } from 'react'
import { NavLink, Link, Outlet, useLocation } from 'react-router-dom'
import { pages } from '../site.js'
import { brand } from '../brand.js'
import Icon from './Icon.jsx'
import './Layout.css'

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
    if (typeof window !== 'undefined') window.scrollTo(0, 0)
    const page = pages.find((p) => p.route === pathname)
    document.title = page && page.route !== '/' ? `${page.name} | ${brand.name}` : `${brand.name} | ${brand.tagline}`
  }, [pathname])

  return (
    <div className="layout">
      <a className="layout-skip" href="#main">Skip to content</a>
      <header className="layout-header">
        <div className="container layout-bar">
          <Link to="/" className="layout-brand" aria-label={`${brand.name} home`}>
            <span className="layout-mark" aria-hidden="true"><Icon name={brand.markIcon || 'sparkles'} size={21} /></span>
            <span>{brand.name}</span>
          </Link>
          <button type="button" className="layout-burger" aria-label="Toggle menu" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          <nav id="site-nav" className={`layout-nav${open ? ' open' : ''}`} aria-label="Main">
            {pages.map((p) => (
              <NavLink key={p.route} to={p.route} end={p.route === '/'} className="layout-link">{p.name}</NavLink>
            ))}
            {brand.cta ? <Link to={brand.cta.to} className="layout-cta">{brand.cta.label}</Link> : null}
          </nav>
        </div>
      </header>
      <main id="main" className="layout-main">
        <Outlet />
      </main>
      <footer className="layout-footer">
        <div className="container layout-foot-grid">
          <div>
            <p className="layout-foot-brand">{brand.name}</p>
            <p className="layout-foot-tag">{brand.tagline}</p>
          </div>
          <nav aria-label="Footer">
            <p className="layout-foot-title">Explore</p>
            {pages.map((p) => (
              <Link key={p.route} to={p.route}>{p.name}</Link>
            ))}
          </nav>
          {brand.email ? (
            <div>
              <p className="layout-foot-title">Contact</p>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </div>
          ) : null}
        </div>
        <div className="container layout-copy">&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</div>
      </footer>
    </div>
  )
}
