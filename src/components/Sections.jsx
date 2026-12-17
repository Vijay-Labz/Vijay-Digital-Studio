import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import './Sections.css'

// Every section is a plain component that receives data. Pages list sections in order, see src/pages/*.jsx.

export function Cta({ to = '/', variant = 'primary', children, className = '' }) {
  const cls = `sk-btn sk-btn-${variant} ${className}`.trim()
  if (typeof to === 'string' && to.startsWith('/')) {
    return <Link className={cls} to={to}>{children}</Link>
  }
  return <a className={cls} href={to}>{children}</a>
}

function Head({ eyebrow, title, subtitle, align = 'center' }) {
  if (!eyebrow && !title && !subtitle) return null
  return (
    <header className={`sk-head sk-head-${align}`}>
      {eyebrow ? <p className="sk-eyebrow">{eyebrow}</p> : null}
      {title ? <h2 className="sk-h2">{title}</h2> : null}
      {subtitle ? <p className="sk-sub">{subtitle}</p> : null}
    </header>
  )
}

function Showcase({ title, highlights = [], stats = [] }) {
  const rows = (highlights.length ? highlights : ['Fast setup', 'Made for your team', 'Clear results']).slice(0, 3)
  const bars = [38, 62, 48, 78, 58, 92, 70]
  return (
    <div className="sk-showcase" aria-hidden="true">
      <i className="sk-orb sk-orb-1" /><i className="sk-orb sk-orb-2" /><i className="sk-orb sk-orb-3" />
      <div className="sk-window">
        <div className="sk-window-bar"><i /><i /><i /><b>{String(title || '').slice(0, 28)}</b></div>
        <div className="sk-window-body">
          <div className="sk-window-side"><i /><i /><i /><i /></div>
          <div className="sk-window-main">
            <div className="sk-window-chart">{bars.map((h, i) => <span key={i} style={{ height: h + '%' }} />)}</div>
            <div className="sk-window-cards">
              {rows.map((r, i) => <div key={i}><em className={'sk-tone-' + (i % 6)} /><span>{r}</span></div>)}
            </div>
            {stats.length ? <div className="sk-window-stats">{stats.slice(0, 3).map((x, i) => <div key={i}><strong>{x.value}</strong><small>{x.label}</small></div>)}</div> : null}
          </div>
        </div>
      </div>
    </div>
  )
}

function Hero({ eyebrow, title, subtitle, primary, secondary, note, image, variant = 'center', highlights = [], stats = [] }) {
  return (
    <section className={`sk-section sk-hero sk-hero-${variant}`} id="top">
      <div className="sk-glow" aria-hidden="true" />
      <div className="sk-container sk-hero-grid">
        <div className="sk-hero-copy">
          {eyebrow ? <p className="sk-pill">{eyebrow}</p> : null}
          <h1 className="sk-h1">{title}</h1>
          {subtitle ? <p className="sk-lead">{subtitle}</p> : null}
          <div className="sk-actions">
            {primary ? <Cta to={primary.to}>{primary.label}</Cta> : null}
            {secondary ? <Cta to={secondary.to} variant="ghost">{secondary.label}</Cta> : null}
          </div>
          {note ? <p className="sk-note">{note}</p> : null}
        </div>
        {variant !== 'split' ? <Showcase title={title} highlights={highlights} stats={stats} /> : null}
        {variant === 'split' ? (
          image ? <aside className="sk-hero-media"><img src={image} alt="" /></aside> : <aside className="sk-hero-card" aria-label="Highlights">
            <div className="sk-card-top" aria-hidden="true"><i /><i /><i /></div>
            <ul className="sk-checks">
              {highlights.map((h, i) => (
                <li key={i}><Icon name="check" size={18} className="sk-check" /><span>{h}</span></li>
              ))}
            </ul>
            {stats.length ? (
              <div className="sk-mini-stats">
                {stats.map((s, i) => (
                  <div key={i}><strong>{s.value}</strong><span>{s.label}</span></div>
                ))}
              </div>
            ) : null}
          </aside>
        ) : null}
      </div>
    </section>
  )
}

function PageHead({ eyebrow, title, subtitle }) {
  return (
    <section className="sk-section sk-pagehead">
      <div className="sk-glow" aria-hidden="true" />
      <div className="sk-container">
        {eyebrow ? <p className="sk-pill">{eyebrow}</p> : null}
        <h1 className="sk-h1">{title}</h1>
        {subtitle ? <p className="sk-lead">{subtitle}</p> : null}
      </div>
    </section>
  )
}

function Logos({ title, items = [] }) {
  return (
    <section className="sk-section sk-logos" aria-label={title || 'Trusted by'}>
      <div className="sk-container">
        {title ? <p className="sk-logos-title">{title}</p> : null}
        <ul className="sk-logo-row">
          {items.map((name, i) => <li key={i}>{name}</li>)}
        </ul>
      </div>
    </section>
  )
}

function Features({ eyebrow, title, subtitle, items = [], columns = 3 }) {
  return (
    <section className="sk-section" id="features">
      <div className="sk-container">
        <Head eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className={`sk-grid sk-cols-${columns}`}>
          {items.map((it, i) => (
            <article className="sk-card sk-feature" key={i}>
              <span className="sk-icon-wrap"><Icon name={it.icon} index={i} /></span>
              <h3 className="sk-h3">{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stats({ title, items = [] }) {
  return (
    <section className="sk-section sk-stats-section">
      <div className="sk-container">
        {title ? <Head title={title} /> : null}
        <dl className="sk-stats">
          {items.map((s, i) => (
            <div key={i}><dt>{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Steps({ eyebrow, title, subtitle, items = [] }) {
  return (
    <section className="sk-section" id="how-it-works">
      <div className="sk-container">
        <Head eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <ol className="sk-steps">
          {items.map((s, i) => (
            <li className="sk-card" key={i}>
              <span className="sk-step-num">{i + 1}</span>
              <h3 className="sk-h3">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Pricing({ eyebrow, title, subtitle, tiers = [], note }) {
  const hasAnnual = tiers.some((t) => t.price_annual)
  const [annual, setAnnual] = useState(false)
  return (
    <section className="sk-section" id="pricing">
      <div className="sk-container">
        <Head eyebrow={eyebrow} title={title} subtitle={subtitle} />
        {hasAnnual ? (
          <div className="sk-toggle" role="group" aria-label="Billing period">
            <button type="button" className={annual ? '' : 'on'} aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
            <button type="button" className={annual ? 'on' : ''} aria-pressed={annual} onClick={() => setAnnual(true)}>Yearly <em>save more</em></button>
          </div>
        ) : null}
        <div className="sk-grid sk-cols-3 sk-pricing">
          {tiers.map((t, i) => (
            <article className={`sk-card sk-tier${t.highlight ? ' sk-tier-hot' : ''}`} key={i}>
              {t.highlight ? <span className="sk-ribbon">Most popular</span> : null}
              <h3 className="sk-h3">{t.name}</h3>
              <p className="sk-tier-desc">{t.description}</p>
              <p className="sk-price"><strong>{annual && t.price_annual ? t.price_annual : t.price}</strong>{t.period ? <span>{t.period}</span> : null}</p>
              <ul className="sk-checks">
                {(t.features || []).map((f, j) => (
                  <li key={j}><Icon name="check" size={18} className="sk-check" /><span>{f}</span></li>
                ))}
              </ul>
              {t.cta ? <Cta to={t.cta.to} variant={t.highlight ? 'primary' : 'ghost'} className="sk-block">{t.cta.label}</Cta> : null}
            </article>
          ))}
        </div>
        {note ? <p className="sk-note sk-center">{note}</p> : null}
      </div>
    </section>
  )
}

function initials(name = '') {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '?'
}

function Testimonials({ eyebrow, title, subtitle, items = [] }) {
  return (
    <section className="sk-section" id="testimonials">
      <div className="sk-container">
        <Head eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="sk-grid sk-cols-3">
          {items.map((t, i) => (
            <figure className="sk-card sk-quote" key={i}>
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <span className={`sk-avatar sk-tone-${i % 6}`}>{initials(t.name)}</span>
                <span><strong>{t.name}</strong>{t.role ? <small>{t.role}</small> : null}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Faq({ eyebrow, title, subtitle, items = [] }) {
  return (
    <section className="sk-section" id="faq">
      <div className="sk-container sk-narrow">
        <Head eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="sk-faq">
          {items.map((f, i) => (
            <details key={i} className="sk-card" open={i === 0}>
              <summary>{f.q}<Icon name="plus" size={18} className="sk-plus" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

function CtaBand({ title, text, primary, secondary }) {
  return (
    <section className="sk-section sk-cta-section">
      <div className="sk-container">
        <div className="sk-cta">
          <div className="sk-glow" aria-hidden="true" />
          <h2 className="sk-h2">{title}</h2>
          {text ? <p className="sk-sub">{text}</p> : null}
          <div className="sk-actions sk-center-actions">
            {primary ? <Cta to={primary.to}>{primary.label}</Cta> : null}
            {secondary ? <Cta to={secondary.to} variant="ghost">{secondary.label}</Cta> : null}
          </div>
        </div>
      </div>
    </section>
  )
}

function Story({ eyebrow, title, paragraphs = [], highlights = [] }) {
  return (
    <section className="sk-section" id="story">
      <div className="sk-container sk-split">
        <div>
          {eyebrow ? <p className="sk-eyebrow">{eyebrow}</p> : null}
          <h2 className="sk-h2">{title}</h2>
          {paragraphs.map((p, i) => <p className="sk-body" key={i}>{p}</p>)}
        </div>
        {highlights.length ? (
          <div className="sk-card sk-aside">
            <ul className="sk-checks">
              {highlights.map((h, i) => (
                <li key={i}><Icon name="check" size={18} className="sk-check" /><span>{h}</span></li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  )
}

function Team({ eyebrow, title, subtitle, items = [] }) {
  return (
    <section className="sk-section" id="team">
      <div className="sk-container">
        <Head eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="sk-grid sk-cols-4">
          {items.map((m, i) => (
            <article className="sk-card sk-member" key={i}>
              <span className={`sk-avatar sk-avatar-lg sk-tone-${i % 6}`}>{initials(m.name)}</span>
              <h3 className="sk-h3">{m.name}</h3>
              <p className="sk-role">{m.role}</p>
              {m.bio ? <p>{m.bio}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Timeline({ eyebrow, title, subtitle, items = [] }) {
  return (
    <section className="sk-section" id="timeline">
      <div className="sk-container sk-narrow">
        <Head eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <ol className="sk-timeline">
          {items.map((t, i) => (
            <li key={i}>
              <span className="sk-year">{t.year}</span>
              <div className="sk-card"><h3 className="sk-h3">{t.title}</h3><p>{t.text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Cards({ eyebrow, title, subtitle, items = [], variant = 'plain', columns = 3 }) {
  return (
    <section className="sk-section" id="collection">
      <div className="sk-container">
        <Head eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className={`sk-grid sk-cols-${columns}`}>
          {items.map((it, i) => {
            const body = (
              <>
                {it.image ? <div className="sk-art sk-art-image"><img src={it.image} alt={it.title} loading="lazy" /></div> : <div className={`sk-art sk-tone-${i % 6}`} aria-hidden="true">{it.emoji ? <span>{it.emoji}</span> : <Icon name={it.icon} index={i} size={34} />}</div>}
                <div className="sk-card-body">
                  {it.tag ? <span className="sk-tag">{it.tag}</span> : null}
                  <h3 className="sk-h3">{it.title}</h3>
                  <p>{it.text}</p>
                  {it.price || it.meta ? (
                    <p className="sk-meta">{it.price ? <strong>{it.price}</strong> : null}{it.meta ? <span>{it.meta}</span> : null}</p>
                  ) : null}
                </div>
              </>
            )
            return it.to ? (
              <Link className={`sk-card sk-item sk-item-${variant}`} to={it.to} key={i}>{body}</Link>
            ) : (
              <article className={`sk-card sk-item sk-item-${variant}`} key={i}>{body}</article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function RichText({ eyebrow, title, paragraphs = [] }) {
  return (
    <section className="sk-section">
      <div className="sk-container sk-narrow">
        {eyebrow ? <p className="sk-eyebrow">{eyebrow}</p> : null}
        {title ? <h2 className="sk-h2">{title}</h2> : null}
        {paragraphs.map((p, i) => <p className="sk-body" key={i}>{p}</p>)}
      </div>
    </section>
  )
}

function Contact({ eyebrow, title, subtitle, details = [], topics = [], submit = 'Send message', thanks = 'Thank you. We will reply within one business day.' }) {
  const [sent, setSent] = useState(false)
  return (
    <section className="sk-section" id="contact">
      <div className="sk-container sk-split sk-contact">
        <div>
          {eyebrow ? <p className="sk-eyebrow">{eyebrow}</p> : null}
          <h2 className="sk-h2">{title}</h2>
          {subtitle ? <p className="sk-sub sk-left">{subtitle}</p> : null}
          <ul className="sk-details">
            {details.map((d, i) => (
              <li key={i}>
                <span className="sk-icon-wrap"><Icon name={d.icon} index={i} /></span>
                <span><small>{d.label}</small><strong>{d.value}</strong></span>
              </li>
            ))}
          </ul>
        </div>
        <form className="sk-card sk-form" onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
          {sent ? (
            <p className="sk-sent" role="status">{thanks}</p>
          ) : (
            <>
              <label>Name<input name="name" type="text" required autoComplete="name" placeholder="Your name" /></label>
              <label>Email<input name="email" type="email" required autoComplete="email" placeholder="you@example.com" /></label>
              {topics.length ? (
                <label>Topic
                  <select name="topic" defaultValue={topics[0]}>
                    {topics.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </label>
              ) : null}
              <label>Message<textarea name="message" rows="5" required placeholder="How can we help?" /></label>
              <button type="submit" className="sk-btn sk-btn-primary">{submit}</button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

const registry = {
  hero: Hero, pagehead: PageHead, logos: Logos, features: Features, stats: Stats, steps: Steps, pricing: Pricing,
  testimonials: Testimonials, faq: Faq, cta: CtaBand, story: Story, team: Team, timeline: Timeline,
  cards: Cards, richtext: RichText, contact: Contact,
}

export function Section({ type, ...props }) {
  const Component = registry[type]
  return Component ? <Component {...props} /> : null
}

export default function Sections({ items = [] }) {
  return (
    <>
      {items.map((s, i) => <Section key={i} {...s} />)}
    </>
  )
}
