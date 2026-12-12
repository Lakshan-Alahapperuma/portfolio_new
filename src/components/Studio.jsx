import { useEffect, useRef, useState } from 'react'
import { projects } from '../projects'
import MacBook from './MacBook'
import './Studio.css'

const previews = projects.filter(project => project.screenshot || project.cover)
const intro = 110
const step = 90
const travel = intro + step * previews.length
const clamp = value => Math.min(1, Math.max(0, value))
const number = value => String(value).padStart(2, '0')

// Scroll selects a screen. A short fade finishes even if the viewer
// stops scrolling, and reverses from its current position on direction changes.
function timeline(progress) {
  const distance = progress * travel
  const open = clamp(distance / intro)
  const screen = open < .85 ? 0 : 1 + Math.floor((Math.max(0, distance - intro) + step * .15) / step)
  return { open, screen: Math.min(previews.length, screen) }
}

export default function Studio() {
  const stage = useRef(null)
  const viewer = useRef(null)
  const [active, setActive] = useState(-1)
  const [expanded, setExpanded] = useState(null)
  const project = previews[active]

  useEffect(() => {
    if (expanded) viewer.current.showModal()
  }, [expanded])

  function goTo(index) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setActive(index)
      return
    }
    const element = stage.current
    const panel = element.firstElementChild
    const start = window.scrollY + element.getBoundingClientRect().top - parseFloat(getComputedStyle(panel).top)
    const progress = (intro + (index + .32) * step) / travel
    window.scrollTo({top:start + (element.offsetHeight - panel.offsetHeight) * progress, behavior:'smooth'})
  }

  useEffect(() => {
    const element = stage.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const panel = element.firstElementChild
    const space = panel.querySelector('.studio-space')
    let frame, view, displayed
    let lastTime = 0
    let loading = false
    let disposed = false

    function draw(time) {
      frame = 0
      if (motion.matches) return
      const bounds = element.getBoundingClientRect()
      const height = panel.clientHeight
      if (!height || bounds.bottom < 0 || bounds.top > innerHeight) return
      const panelBox = panel.getBoundingClientRect()
      const progress = clamp((panelBox.top - bounds.top) / Math.max(1, bounds.height - height))
      const {open, screen} = timeline(progress)
      element.style.setProperty('--progress', progress)
      element.style.setProperty('--open', open)
      if (displayed == null || !view) displayed = screen
      const delta = screen - displayed
      // Limit the first step after an idle period so the transition stays visible.
      const advance = Math.min(.16, (time - lastTime) / 320)
      lastTime = time
      displayed = Math.abs(delta) <= advance ? screen : displayed + Math.sign(delta) * advance
      setActive(Math.round(displayed) - 1)
      const fraction = displayed % 1
      const eased = Math.floor(displayed) + fraction * fraction * (3 - 2 * fraction)
      if (view) {
        const box = space.getBoundingClientRect()
        view.draw(open, eased, panel.clientWidth, height, {
          x: box.left - panelBox.left + box.width / 2,
          y: box.top - panelBox.top + box.height / 2,
          width: box.width,
          height: box.height
        })
      }
      if (displayed !== screen) update()
    }

    function update() {
      if (!frame && !motion.matches) frame = requestAnimationFrame(draw)
    }

    async function init() {
      if (motion.matches) {
        setActive(0)
        return
      }
      if (loading || disposed) return
      loading = true
      try {
        const images = Array.from(space.querySelectorAll('img'))
        const [{ createStudio }] = await Promise.all([
          import('../studio/scene'),
          ...images.map(image => image.decode())
        ])
        if (disposed) return
        view = createStudio(element.querySelector('canvas'), images)
        element.classList.add('ready')
        update()
      } catch (error) {
        console.warn('Using the CSS laptop preview', error)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) init()
    }, { rootMargin: '100% 0px' })
    observer.observe(element)
    const resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(space)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    motion.addEventListener('change', init)
    motion.addEventListener('change', update)
    update()
    return () => {
      disposed = true
      observer.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      motion.removeEventListener('change', init)
      motion.removeEventListener('change', update)
      cancelAnimationFrame(frame)
      element.classList.remove('ready')
      view?.dispose()
    }
  }, [])

  return (
    <div id="studio" ref={stage} style={{'--travel': travel + 'svh'}}>
      <div className="studio-panel">
        <div className="studio-backdrops" aria-hidden="true">
          {previews.map((item, i) => (
            <div key={item.id} className={i === active ? 'visible' : ''}
              style={{ backgroundImage: 'url("' + (item.screenshot || item.cover) + '")' }} />
          ))}
        </div>
        <canvas aria-hidden="true" />
        <div className="studio-body container">
          <div className="studio-space">
            <div className="backup-laptop">
              <MacBook>
                <strong aria-hidden="true">&lt;/&gt;</strong>
                {previews.map((item, i) => (
                  <img key={item.id} src={item.screenshot || item.cover} alt={item.title}
                    data-cover={item.cover ? 'true' : undefined} hidden={i !== active}
                    fetchpriority="low" decoding="async" />
                ))}
              </MacBook>
            </div>
          </div>
          <div className="studio-copy" aria-live="polite" aria-atomic="true">
            {project && (
              <article key={project.id}>
                <div className="studio-category">{project.category}{project.cover && ' · Cover photo'}</div>
                <h3>{project.title.split(' — ')[0].replace(' Company Website', '')}</h3>
                <p>{project.shortDesc}</p>
                <ul>
                  {project.highlights.map(item => <li key={item}>{item}</li>)}
                </ul>
                <div className="studio-tags">
                  {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
                {project.url && (
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    {project.linkLabel} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            )}
          </div>
        </div>
        <div className="studio-caption container">
          <span>LA <b>/</b> Project showcase</span>
          <a href="#skills">Skip to skills ↓</a>
        </div>
        <div className="studio-track container">
          <span>{project ? number(active + 1) + ' / ' + number(previews.length) : 'Scroll to explore'}</span>
          <i aria-hidden="true" />
          {project && (
            <button className="expand-project" aria-haspopup="dialog" onClick={() => setExpanded(project)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6" />
              </svg>
              View full size
            </button>
          )}
          <div className="studio-controls">
            <button aria-label="Previous project" disabled={active <= 0} onClick={() => goTo(active - 1)}>←</button>
            <button aria-label="Next project" disabled={active === previews.length - 1} onClick={() => goTo(active + 1)}>→</button>
          </div>
        </div>
      </div>
      <dialog className="studio-viewer" ref={viewer} aria-label="Full-size project preview"
        onClose={() => setExpanded(null)}
        onClick={event => { if (event.target === event.currentTarget) viewer.current.close() }}>
        {expanded && <>
          <div>
            <strong>{expanded.title.split(' — ')[0]}{expanded.cover && ' · Cover photo'}</strong>
            <button aria-label="Close preview" onClick={() => viewer.current.close()}>×</button>
          </div>
          <img src={expanded.screenshot || expanded.cover} alt={expanded.title} />
        </>}
      </dialog>
    </div>
  )
}
