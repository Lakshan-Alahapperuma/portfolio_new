// Canvas textures and WebGL lights share the page palette.
const theme = getComputedStyle(document.documentElement)
export const accent = theme.getPropertyValue('--rose').trim()
export const ink = theme.getPropertyValue('--cream').trim()
export const bg = theme.getPropertyValue('--navy').trim()
export const panel = theme.getPropertyValue('--slate').trim()

export function artwork(width, height, paint) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  paint(canvas.getContext('2d'))
  return canvas
}

function rect(c, x, y, w, h, r, color) {
  c.fillStyle = color
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fill()
}

function text(c, value, x, y, size, color = ink, font = 'monospace') {
  c.fillStyle = color
  c.font = 'bold ' + size + 'px ' + font
  c.fillText(value, x, y)
}

export function editor(c) {
  rect(c, 0, 0, 1440, 880, 0, bg)
  rect(c, 0, 0, 1440, 90, 0, panel)
  ;['#ff5f57', '#ffbd2e', '#28c840'].forEach((color, i) => rect(c, 38 + 38*i, 34, 21, 21, 11, color))
  text(c, 'portfolio  /  src  /  projects.jsx', 425, 56, 30, ink)
  const lines = [
    'import { projects } from "./work"',
    '',
    'export function Portfolio() {',
    '  return projects.map(project => (',
    '    <Project key={project.id}',
    '      title={project.title}',
    '      stack={project.tags}',
    '    />',
    '  ))',
    '}'
  ]
  lines.forEach((line, i) => {
    text(c, i + 1, 52, 175 + i*57, 31, '#a8a9bc')
    text(c, line, 150, 175 + i*57, 43, [0,2,4,7].includes(i) ? accent : i===3 ? '#a3c9f8' : ink)
  })
  rect(c, 0, 755, 1440, 125, 0, panel)
  text(c, '> npm run build', 72, 834, 38, '#99edbd')
  text(c, '✓ ready', 1110, 834, 38, '#99edbd')
}

export function badge(c, label) {
  rect(c, 3, 3, 250, 250, 44, accent + '99')
  rect(c, 6, 6, 244, 244, 41, bg)
  if (label === 'React') {
    c.strokeStyle = '#70d9ff'
    c.lineWidth = 8
    for (let i=0; i<3; i++) {
      c.beginPath()
      c.ellipse(128,128,100,39,i*Math.PI/3,0,Math.PI*2)
      c.stroke()
    }
    rect(c,109,109,38,38,19,'#70d9ff')
  } else if (label === 'JS') {
    rect(c, 46, 46, 164, 164, 8, '#ffda45')
    text(c, label, 85, 193, 94, '#161616','Arial')
  } else {
    c.textAlign = 'center'
    text(c, label, 128, 158, 93, accent)
  }
}

export function pool(c) {
  const fade = c.createRadialGradient(256,256,0,256,256,256)
  fade.addColorStop(0,'#fff')
  fade.addColorStop(.44,'#ffffff66')
  fade.addColorStop(1,'#ffffff00')
  rect(c,0,0,512,512,0,fade)
}

export function snippet(c) {
  rect(c,0,0,640,238,20,accent + '88')
  rect(c,3,3,634,232,18,bg)
  text(c,'const work = await db',36,64,40,accent)
  text(c,'  .select("projects")',36,128,40,ink)
  text(c,'  .orderBy("date")',36,191,40,'#a3c9f8')
}
