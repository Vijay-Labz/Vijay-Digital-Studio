import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App.jsx'
import { pages } from './site.js'

const mount = (route) => render(
  <MemoryRouter initialEntries={[route]}>
    <App />
  </MemoryRouter>,
)

describe('every page', () => {
  for (const p of pages) {
    describe(`${p.name} (${p.route})`, () => {
      it('renders real content inside <main>', () => {
        const { container } = mount(p.route)
        const main = container.querySelector('main')
        expect(main).not.toBeNull()
        expect(main.textContent.trim().length).toBeGreaterThan(40)
      })

      it('has exactly one h1', () => {
        const { container } = mount(p.route)
        expect(container.querySelectorAll('h1').length).toBe(1)
      })

      it('gives every image an alt attribute and every button a type', () => {
        const { container } = mount(p.route)
        for (const img of container.querySelectorAll('img')) expect(img.hasAttribute('alt')).toBe(true)
        for (const b of container.querySelectorAll('button')) expect(b.getAttribute('type')).toBeTruthy()
      })

      it('only links to pages that exist', () => {
        const { container } = mount(p.route)
        const known = new Set(pages.map((x) => x.route))
        for (const a of container.querySelectorAll('a[href^="/"]')) expect(known.has(a.getAttribute('href'))).toBe(true)
      })
    })
  }

  it('shows a navigation link for every page', () => {
    const { container } = mount('/')
    const links = [...container.querySelectorAll('nav a')].map((a) => a.getAttribute('href'))
    for (const p of pages) expect(links).toContain(p.route)
  })
})
