import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { editor } from './graphics'

// Geometry is centered on the front face's normal (local +Z). Independent
// corner and edge radii keep the thin aluminum shells rounded in plan view.
function casing(width, height, thickness, radius, bevel) {
  const x = width / 2 - bevel
  const y = height / 2 - bevel
  const r = radius - bevel
  const shape = new T.Shape()
  shape.moveTo(-x + r, -y)
  shape.lineTo(x - r, -y)
  shape.quadraticCurveTo(x, -y, x, -y + r)
  shape.lineTo(x, y - r)
  shape.quadraticCurveTo(x, y, x - r, y)
  shape.lineTo(-x + r, y)
  shape.quadraticCurveTo(-x, y, -x, y - r)
  shape.lineTo(-x, -y + r)
  shape.quadraticCurveTo(-x, -y, -x + r, -y)
  const depth = thickness - 2 * bevel
  return new T.ExtrudeGeometry(shape, {
    depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 8
  }).translate(0, 0, -depth / 2)
}

function apple(c, x, y, size, color) {
  c.save()
  c.translate(x, y)
  c.scale(size / 100, size / 100)
  c.fillStyle = color
  c.fill(new Path2D(
    'M50 25 C49 13 58 3 71 1 C71 13 62 24 50 25 Z ' +
    'M50 31 C40 31 37 24 24 28 C7 33 4 55 13 75 C19 88 26 99 34 99 ' +
    'C40 99 43 95 51 95 C59 95 62 99 69 99 C77 99 86 85 91 72 ' +
    'C73 65 72 44 87 36 C76 21 62 26 50 31 Z'
  ))
  c.restore()
}

function lidMark(c) {
  const ink = c.createLinearGradient(80, 0, 440, 512)
  ink.addColorStop(0, '#030407')
  ink.addColorStop(.48, '#27282c')
  ink.addColorStop(.52, '#151619')
  ink.addColorStop(1, '#050506')
  apple(c, 0, 0, 512, ink)
}

function desktop(paint, appName) {
  return c => {
    c.beginPath()
    c.roundRect(0, 0, 1440, 942, [32, 32, 0, 0])
    c.clip()
    c.fillStyle = '#1d1d21'
    c.fillRect(0, 0, 1440, 62)
    apple(c, 27, 13, 32, '#f8f8f8')
    c.fillStyle = '#fafafa'
    c.font = 'bold 25px Arial'
    c.fillText(appName, 82, 40)
    c.font = '25px Arial'
    c.fillText('File    Edit    View    Window', 220, 40)
    c.fillText('9:41 AM', 1295, 40)
    c.strokeStyle = '#eee'
    c.lineWidth = 3
    c.beginPath()
    c.roundRect(1210, 20, 46, 22, 6)
    c.stroke()
    c.fillRect(1214, 24, 35, 14)
    c.fillRect(1260, 26, 3, 10)
    for (const r of [5, 13, 21]) {
      c.beginPath()
      c.arc(1165, 41, r, -2.34, -.8)
      c.stroke()
    }
    c.translate(0, 62)
    paint(c)
  }
}

// Keep the original camera-ready pages unscaled. A wider screenshot sits
// in a browser window on a softly colored desktop, preserving both edges.
function projectScreen(image) {
  return desktop(c => {
    const ratio = image.naturalWidth / image.naturalHeight
    if (image.dataset.cover) {
      const scale = Math.max(1440/image.naturalWidth, 880/image.naturalHeight)
      const width = image.naturalWidth * scale
      const height = image.naturalHeight * scale
      c.drawImage(image, (1440-width)/2, (880-height)/2, width, height)
      const shade = c.createLinearGradient(0, 300, 0, 880)
      shade.addColorStop(0, 'transparent')
      shade.addColorStop(1, '#10122de6')
      c.fillStyle = shade
      c.fillRect(0, 0, 1440, 880)
      c.fillStyle = '#fff'
      c.font = 'bold 92px Arial'
      c.fillText('VetiPlus', 72, 750)
      c.font = '36px Arial'
      c.fillText('Veterinary care & grooming', 76, 811)
      return
    }
    if (Math.abs(ratio - 1440/880) < .005) {
      c.drawImage(image, 0, 0, 1440, 880)
      return
    }
    const gradient = c.createLinearGradient(0, 0, 1440, 880)
    gradient.addColorStop(0, '#dfc5b6')
    gradient.addColorStop(1, '#635753')
    c.fillStyle = gradient
    c.fillRect(0, 0, 1440, 880)
    const width = Math.min(1380, 752 * ratio)
    const height = width / ratio
    c.translate((1440-width)/2, (880-height-64)/2)
    c.beginPath()
    c.roundRect(0, 0, width, height+64, 18)
    c.fillStyle = '#f4f3f1'
    c.shadowColor = '#17122066'
    c.shadowBlur = 28
    c.shadowOffsetY = 12
    c.fill()
    c.shadowColor = 'transparent'
    c.clip()
    const colors = ['#ff5e57','#ffbd2e','#28c840']
    colors.forEach((color,i) => {
      c.fillStyle = color
      c.beginPath()
      c.arc(32+i*30,32,10,0,Math.PI*2)
      c.fill()
    })
    c.fillStyle = '#e3e1df'
    c.beginPath()
    c.roundRect(width*.26,12,width*.48,40,10)
    c.fill()
    c.fillStyle = '#383839'
    c.textAlign = 'center'
    c.font = '24px Arial'
    c.fillText(image.alt.split(' — ')[0],width/2,40)
    c.drawImage(image,0,64,width,height)
  }, image.dataset.cover ? 'Preview' : 'Safari')
}

// Key widths are in standard key units. Both the keycaps and their legends
// use the same positions so the staggered rows line up at any camera angle.
const rows = [
  ['esc:1.5', ...Array.from({ length: 12 }, (_,i) => 'F' + (i+1)), '◉:1.5'],
  [...'`1234567890-=', 'delete:2'],
  ['tab:1.5', ...'QWERTYUIOP[]', '\\:1.5'],
  ['caps:1.75', ...'ASDFGHJKL;\'', 'return:2.25'],
  ['shift:2.25', ...'ZXCVBNM,./', 'shift:2.75'],
  ['fn', '⌃', '⌥', '⌘:1.25', ' :5.5', '⌘:1.25', '⌥', '←', '↕', '→']
]

function keyboard({ scene, place, print, texture }) {
  const keyMaterial = new T.MeshStandardMaterial({ color: 0x121215, roughness: .62, envMapIntensity: .28 })
  const keys = place(scene, new T.InstancedMesh(
    new RoundedBoxGeometry(.299, .039, .282, 2, .018), keyMaterial, rows.flat().length
  ))
  const legends = texture(1800, 720, c => {
    let index = 0
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.fillStyle = '#f9f9fc'
    rows.forEach((row, i) => {
      let cursor = 0
      for (const spec of row) {
        const [label, units = '1'] = spec.split(':')
        const width = Number(units)
        const center = cursor + width / 2
        const matrix = new T.Matrix4().makeScale((width * .33 - .031) / .299, 1, 1)
        matrix.setPosition((center - 7.5) * .33, .217, (i - 2.5) * .315 - .68)
        keys.setMatrixAt(index++, matrix)
        c.font = (label.length > 1 ? '31px' : '40px') + ' Arial'
        c.fillText(label, center * 120, (i + .5) * 120)
        cursor += width
      }
    })
  })
  print(scene, legends, 4.95, 1.89, 0, .238, -.68, { transparent:true }).rotation.x = -Math.PI/2
}

export function macbook(parts, screenshots) {
  const { scene, place, box, print, texture } = parts
  const silver = new T.MeshStandardMaterial({ color:0xbabdc3, roughness:.28, metalness:.84, envMapIntensity:.74 })
  const glass = new T.MeshStandardMaterial({ color:0xa9aaae, roughness:.44, metalness:.68, envMapIntensity:.55 })
  const bezel = new T.MeshBasicMaterial({ color:0x050506 })
  const charcoal = new T.MeshStandardMaterial({ color:0x101014, roughness:.68, envMapIntensity:.22 })
  function horizontal(material, geometry, y, z) {
    place(scene, new T.Mesh(geometry, material), 0, y, z).rotation.x = -Math.PI/2
  }
  horizontal(silver, casing(6, 4.08, .19, .26, .048), .115, 0)
  horizontal(charcoal, casing(5.01, 1.95, .018, .08, .005), .206, -.68)
  horizontal(charcoal, casing(2.65, 1.50, .008, .105, .002), .208, 1.165)
  horizontal(glass, casing(2.63, 1.48, .01, .095, .002), .209, 1.165)
  box(scene, charcoal, 1.25, .043, .045, 0, .183, 2.019, .02)
  box(scene, bezel, 4.96, .10, .12, 0, .217, -1.951)
  const grille = texture(128, 896, c => {
    c.fillStyle = '#131317'
    for (let y = 4; y < 896; y += 8) {
      for (let x = 4; x < 128; x += 8) {
        c.beginPath()
        c.arc(x, y, 2.6, 0, 2*Math.PI)
        c.fill()
      }
    }
  })
  for (const side of [-1, 1]) {
    for (const z of [-1.36, -.98]) box(scene, bezel, .014, .061, .195, side * 2.998, .12, z, .007)
    print(scene, grille, .28, 1.86, side * 2.754, .211, -.68, {transparent:true}).rotation.x = -Math.PI/2
  }
  keyboard(parts)

  const lid = place(scene, new T.Group(), 0, .297, -1.99)
  place(lid, new T.Mesh(casing(6, 4.02, .083, .255, .022), silver), 0, 2.01, 0)
  place(lid, new T.Mesh(casing(5.96, 3.98, .012, .235, .004), bezel), 0, 2.01, .045)
  // Fit the entire site below the menu bar, including wider showroom captures.
  const screens = [
    desktop(editor, 'Code'),
    ...screenshots.map(projectScreen)
  ].map((paint, index) => {
    const layer = print(lid, texture(1440, 942, paint), 5.80, 3.794, 0, 2.03, .054,
      { transparent:true, depthWrite:false })
    layer.renderOrder = index
    return layer
  })
  place(lid, new T.Mesh(casing(.78, .235, .01, .053, .002), bezel), 0, 3.84, .063)
  place(lid, new T.Mesh(new T.SphereGeometry(.026, 16, 8), charcoal), 0, 3.82, .065)
  print(lid, texture(512, 512, lidMark), .85, .85, 0, 2.01, -.043, { transparent:true }).rotation.y = Math.PI
  // The next screen fades over the current one without distorting text.
  function revealProjects(position) {
    const current = Math.floor(position)
    const fraction = position - current
    screens.forEach((layer, index) => {
      layer.visible = index === current || (index === current + 1 && fraction > 0)
      layer.material.opacity = index === current ? 1 : fraction
    })
  }
  return { lid, revealProjects }
}
