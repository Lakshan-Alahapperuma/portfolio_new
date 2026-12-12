import * as T from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import { accent, artwork, badge, bg, ink, panel, pool, snippet } from './graphics'
import { macbook } from './macbook'

const { lerp, smoothstep } = T.MathUtils
const pi = Math.PI

export function createStudio(canvas, screenshots) {
  const renderer = new T.WebGLRenderer({ canvas, alpha:true, antialias:true })
  const scene = new T.Scene()
  const camera = new T.PerspectiveCamera(36, 1, .05, 70)
  const plane = new T.PlaneGeometry(1, 1)

  // Softbox reflections across the brushed metal edges and trackpad.
  const room = new RoomEnvironment()
  const pmrem = new T.PMREMGenerator(renderer)
  const reflections = pmrem.fromScene(room, .04)
  scene.environment = reflections.texture
  room.dispose()
  pmrem.dispose()

  function place(parent, object, x=0, y=0, z=0) {
    parent.add(object)
    object.position.set(x, y, z)
    return object
  }
  function box(parent, material, w, h, d, x, y, z, radius=.04) {
    return place(parent, new T.Mesh(new RoundedBoxGeometry(w,h,d,2,radius),material),x,y,z)
  }
  function print(parent, map, w, h, x, y, z, options={}) {
    const mat = new T.MeshBasicMaterial({ map, ...options })
    const mesh = place(parent,new T.Mesh(plane,mat),x,y,z)
    mesh.scale.set(w,h,1)
    return mesh
  }
  function texture(w,h,paint) {
    const map = new T.CanvasTexture(artwork(w,h,paint))
    map.colorSpace = T.SRGBColorSpace
    map.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy())
    return map
  }

  const dark = new T.MeshStandardMaterial({ color:panel, roughness:.5, metalness:.35 })
  const rose = new T.MeshBasicMaterial({color:accent})
  place(scene,new T.HemisphereLight(ink,panel,1.15))
  place(scene,new T.DirectionalLight(0xf6f8ff,2.6),-3,6,4)
  place(scene,new T.DirectionalLight(accent,2.5),5,2,-4)
  const screenLight = place(scene,new T.PointLight(0xa6cfff,2.5,6),0,1.9,-.75)

  const { lid, revealProjects } = macbook({scene, place, box, print, texture}, screenshots)

  // Rose light reflected in the desk, contact shadow and perspective grid.
  const glow = texture(512,512,pool)
  function lightPool(x,y,z,w,h,color,opacity) {
    const surface = print(scene,glow,w,h,x,y,z,{color,opacity,transparent:true,depthWrite:false})
    surface.rotation.x = -pi/2
    return surface
  }
  lightPool(0,-.045,-1.9,19,11,accent,.40)
  lightPool(0,-.016,0,10,6.5,0x060815,1)
  lightPool(0,-.008,1.86,8,1.6,0x030415,.9)
  lightPool(-3,-.03,.4,7,5,accent,.23)
  const grid = place(scene,new T.GridHelper(45,75,accent,ink),0,-.06,0)
  grid.material.transparent=true
  grid.material.opacity=.085
  scene.fog = new T.FogExp2(bg,.038)
  scene.traverse(o=>{ if(o.material && o!==grid) o.material.fog=false })

  const floaters = ['React','JS','</>','{ }'].map(label =>
    print(scene,texture(256,256,c=>badge(c,label)),.87,.87,0,0,0,{transparent:true,depthWrite:false,fog:false}))
  const query = print(scene,texture(640,238,snippet),2.55,.95,0,0,0,{transparent:true,depthWrite:false,fog:false})
  const database = place(scene,new T.Group())
  const discs = Array.from({length:3},()=>{
    const part = place(database,new T.Group())
    place(part,new T.Mesh(new T.CylinderGeometry(.48,.48,.25,48),dark))
    const ring = place(part,new T.Mesh(new T.TorusGeometry(.477,.015,8,48),rose),0,.11,0)
    ring.rotation.x = pi/2
    return part
  })

  let width, height, previousProgress, previousScreen, previousSlot
  function draw(p,screen,w,h,slot) {
    if (!w || !h || !slot.width || !slot.height) return
    if (w === width && h === height && p === previousProgress && screen === previousScreen &&
        slot.x === previousSlot.x && slot.y === previousSlot.y &&
        slot.width === previousSlot.width && slot.height === previousSlot.height) return
    previousSlot = slot
    previousScreen = screen
    previousProgress = p
    if (w!==width || h!==height) {
      width=w
      height=h
      // Preserve fine UI text on Retina screens while limiting very large buffers.
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(5000000 / (w*h))))
      renderer.setSize(w,h,false)
      camera.aspect=w/h
      camera.updateProjectionMatrix()
    }
    const open = smoothstep(p,0,.48)
    const approach = smoothstep(p,.52,.88)
    const orbit = smoothstep(p,0,.57)
    const show = smoothstep(p,.36,.48)*(1-smoothstep(p,.58,.74))
    lid.rotation.x = lerp(pi/2,-.13,open) + .065*approach
    screenLight.intensity = 2.5*open
    grid.material.opacity = lerp(.085,.018,approach)
    revealProjects(screen)
    const narrow = camera.aspect<1.1
    const yaw = lerp(-pi + .58,.14,orbit) * (1-approach)
    const pitch = lerp(.82,.24,smoothstep(p,.15,.51))-.175*approach
    const wideShot = narrow ? Math.max(17.8, 12.7 / camera.aspect) : Math.max(11.6, 18.8 / camera.aspect)
    // Shift the projection after the opening orbit so the laptop stays
    // centered in its layout column without rotating away from the viewer.
    const dock = smoothstep(p, .58, .85)
    // A longer lens and a matched lid tilt leave the screen square to the camera.
    // Frame the nearer front lip as well as the display in the available space.
    camera.fov = lerp(36, 15, dock)
    camera.setViewOffset(w,h, (w/2 - slot.x)*dock, (h/2 - slot.y)*dock, w,h)
    const focal = h / (2 * Math.tan(camera.fov * pi / 360))
    const fit = Math.max(2.12 + 6.25*focal/slot.width, 1.3 + 4.86*focal/slot.height)
    const orbitDistance = wideShot * Math.tan(pi/10) / Math.tan(camera.fov*pi/360)
    const distance = lerp(orbitDistance, fit, dock) + 1.4 * Math.sin(pi * orbit)
    const targetY = lerp(.12,1.76,open)+.15*approach
    const targetZ = 0
    camera.position.set(Math.sin(yaw)*Math.cos(pitch)*distance,targetY+Math.sin(pitch)*distance,targetZ+Math.cos(yaw)*Math.cos(pitch)*distance)
    camera.lookAt(0,targetY,targetZ)
    // In portrait orientation the surrounding elements use the space above
    // and below the laptop rather than shrinking the screen to fit a wide orbit.
    const lift = Math.sin(p*pi)
    floaters.forEach((tile,i)=>{
      const side = i%2===0 ? -1 : 1
      const upper = i<2
      const drift = .22*Math.sin(p*7+i)
      if (narrow) {
        tile.position.set(side*(2.72+drift),upper ? 5.23+drift : -1.3+drift,upper ? -1.6 : 1)
      } else {
        tile.position.set(side*(4.45+drift), upper ? 3.81+drift : .55+drift,upper ? -1 : 1)
      }
      tile.rotation.set(.14, yaw-side*.36,side*(.26-.4*lift)+.22*Math.cos(i+7*p))
      tile.scale.setScalar(.9*show)
      tile.visible=show>.001
    })
    query.visible=show>.001
    query.position.set(narrow ? 0 : 4.5,narrow ? 5.25 : 2.15,-.6)
    query.rotation.set(.1,yaw-.28,.06*Math.sin(p*9))
    query.scale.set(2.55*show,.95*show,1)
    database.position.set(narrow ? 0 : -4.25,narrow ? -1.35 : 2.1,narrow ? 1.4 : 0)
    database.rotation.set(.18,p*4,.15)
    database.visible=show>.001
    database.scale.setScalar(.84*show)
    discs.forEach((part,i)=>{part.position.y=(i-1)*(.28+.26*lift)})
    renderer.render(scene,camera)
  }

  function dispose() {
    const assets = new Set()
    scene.traverse(o=>{
      if (o.isInstancedMesh) o.dispose()
      if (o.geometry) assets.add(o.geometry)
      if (o.material) {
        assets.add(o.material)
        if(o.material.map) assets.add(o.material.map)
      }
    })
    assets.forEach(asset=>asset.dispose())
    reflections.dispose()
    renderer.dispose()
  }
  return { draw, dispose }
}
