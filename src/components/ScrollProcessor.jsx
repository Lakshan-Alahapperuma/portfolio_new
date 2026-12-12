import { useEffect, useRef } from 'react'
import './ScrollProcessor.css'

const clamp = n => Math.max(0, Math.min(1, n))
const smooth = n => n * n * (3 - 2 * n)

function Layer({ level }) {
  return (
    <div className="chip-layer" style={{ '--level': level }}>
      <div className="chip-face">
        {level === 1 && (
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
            <path d="M32 35 16 50l16 15m36-30 16 15-16 15M57 26 43 74" />
          </svg>
        )}
      </div>
      {[0, 90, 180, 270].map(angle => (
        <div className="chip-edge" key={angle} style={{ transform: 'rotateZ(' + angle + 'deg) translateY(60px) rotateX(-90deg)' }} />
      ))}
      <div className="chip-back" />
    </div>
  )
}

export default function ScrollProcessor() {
  const rig = useRef(null)
  useEffect(() => {
    const node = rig.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const hero = document.querySelector('.art')
    const studio = document.querySelector('#studio')
    const headings = [...document.querySelectorAll('main .section h2')]
    let frame, anchors, gutter, blurDistance, studioStart, studioEnd

    // Recalculate document coordinates only when content size changes.
    function measure() {
      const rect = hero.getBoundingClientRect()
      blurDistance = Math.max(180, rect.top + scrollY + rect.height * .42 - 120)
      const bounds = studio.getBoundingClientRect()
      studioStart = bounds.top + scrollY
      studioEnd = bounds.bottom + scrollY
      const mobile = innerWidth <= 740
      gutter = document.querySelector('#home').getBoundingClientRect().left
      anchors = [{
        x: rect.right - rect.width * .12,
        y: rect.top + scrollY + rect.height * .68,
        size: Math.min(112, rect.width * .21),
        range: rect.height * .68
      }]
      for (const heading of headings) {
        const box = heading.getBoundingClientRect()
        // In two-column sections the heading stretches to the height of the copy.
        const split = box.width < innerWidth / 2
        anchors.push({
          split,
          x: split ? box.left + box.width * .4 : innerWidth - gutter - (mobile ? 32 : 64),
          y: box.top + scrollY + (split ? 162 : box.height / 2),
          size: split ? 108 : mobile ? 39 : 64,
          range: mobile ? 175 : 260
        })
      }
      // Leave room for the model to fold away between neighboring headings.
      for (let i = 1; i < anchors.length; i++) {
        const limit = (anchors[i].y - anchors[i - 1].y) / 2 - 65
        anchors[i].range = Math.min(anchors[i].range, limit)
        anchors[i - 1].range = Math.min(anchors[i - 1].range, limit)
      }
      schedule()
    }

    function render() {
      frame = 0
      const y = scrollY
      const center = innerHeight * .54
      const blur = smooth(clamp((y - 8) / blurDistance))
      hero.style.setProperty('--blur', blur * 12 + 'px')
      hero.style.setProperty('--zoom', 1 + blur * .09)
      const inside = y + center - studioStart
      const remaining = studioEnd - y - center
      node.style.opacity = 1 - smooth(clamp(Math.min(inside, remaining) / 100))
      const nearest = anchors.reduce((a, b) =>
        Math.abs(a.y - y - center) < Math.abs(b.y - y - center) ? a : b)
      const offset = nearest.y - y - center
      const distance = nearest === anchors[0] ? -offset : Math.abs(offset)
      const dock = smooth(clamp(1 - Math.max(0, distance - 65) / nearest.range))
      const marginSize = gutter >= 65 ? Math.min(42, gutter * .46) : 0
      const marginX = innerWidth - gutter / 2
      const phase = y / 135
      const style = node.style
      // Fold to zero before switching columns, never fly across a paragraph.
      const inColumn = nearest.split && dock > .2
      const size = inColumn
        ? nearest.size * (dock - .2) / .8
        : nearest.split ? marginSize * (1 - dock * 5) : marginSize + (nearest.size - marginSize) * dock
      const x = inColumn ? nearest.x : nearest.split ? marginX : marginX + (nearest.x - marginX) * dock
      const follow = inColumn ? 1 : nearest.split ? 0 : smooth(clamp(dock * 5))
      style.transform = `translate3d(${x}px, ${center + offset * follow}px, 0) scale(${size / 120})`
      style.setProperty('--turn', (32 + y * .19) + 'deg')
      style.setProperty('--tilt', (51 + 12 * Math.sin(phase)) + 'deg')
      style.setProperty('--gap', (17 + 24 * (1 - Math.cos(phase)) / 2) + 'px')
    }

    function schedule() {
      if (!motion.matches && !frame) frame = requestAnimationFrame(render)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(hero)
    document.querySelectorAll('main section').forEach(section => observer.observe(section))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    motion.addEventListener('change', schedule)
    measure()
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      motion.removeEventListener('change', schedule)
    }
  }, [])

  return (
    <div className="chip-rig" ref={rig} aria-hidden="true">
      <div className="chip-stack">
        {[-1, 0, 1].map(level => <Layer level={level} key={level} />)}
      </div>
    </div>
  )
}
