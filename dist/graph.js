const SVG = 'http://www.w3.org/2000/svg'
const MODES = ['all', 'lineage', 'technique']
const MAX_ZOOM = 3.4

// Keep the hub's visual descendants together and the feedback chain across the bottom.
const DESKTOP = {
  av: [72, 62], 'remote-viewing': [220, 50], dots: [368, 46], omen: [529, 57],
  tv: [73, 179], stitches: [298, 160], kastle: [501, 177],
  break: [677, 86], orbit: [835, 137],
  rig: [131, 284], signal: [316, 253], sampler: [494, 266],
  desk: [218, 363], gaze: [409, 360], noise: [643, 321], deluxe: [817, 304]
}

const PHONE = {
  'remote-viewing': [57, 40], dots: [172, 37], omen: [286, 42],
  av: [55, 121], stitches: [172, 119], break: [288, 125],
  tv: [55, 201], signal: [172, 203], kastle: [288, 209],
  rig: [57, 282], sampler: [175, 286], orbit: [289, 294],
  desk: [80, 365], gaze: [221, 374],
  noise: [157, 449], deluxe: [286, 453]
}

// Each socket carries a miniature drawing of one of the project's working parts.
const GLYPHS = {
  'remote-viewing': '<rect x="-10" y="-8" width="20" height="16" rx="2"/><path d="M-7-4h11M-5 0h12M-7 4h9"/>',
  sampler: '<path d="M-9-9h18v18H-9Z M0-9V9M-9 0H9 M-7-7l5 5M-2-7l-5 5M2 2l5 5M7 2L2 7"/>',
  signal: '<path d="M-5 9 0-2 5 9 M-3 6h6 M-5-6a6 6 0 000 8 M5-6a6 6 0 010 8 M-8-9a10 10 0 000 14 M8-9a10 10 0 010 14"/><circle cy="-2" r="1.6" fill="currentColor" stroke="none"/>',
  stitches: '<path d="M-10 6 -4-9 M-4 9 3-9 M2 9 9-7 M-10-1 8 4"/>',
  deluxe: '<path d="M-10-3 -5-8 5-8 10-3 0 9Z M-10-3H10 M-4-3 0 9 4-3 0-8Z"/>',
  noise: '<path d="M-11 2h3l1-5 2 9 2-14 2 16 2-12 2 7 2-9 2 10 1-4h3"/>',
  omen: '<circle r="8"/><circle r="3"/><path d="M-9 7 -5 4 M3-8l2-2 M7 4l3 3 2-1"/>',
  dots: '<g fill="currentColor" stroke="none"><circle cx="-7" cy="-6" r="1.6"/><circle cy="-6" r="1.6"/><circle cx="7" cy="-6" r="1.6"/><circle cx="-7" cy="0" r="1.6"/><circle r="2.5"/><circle cx="7" r="1.6"/><circle cx="-7" cy="6" r="1.6"/><circle cy="6" r="1.6"/><circle cx="7" cy="6" r="1.6"/></g>',
  kastle: '<rect x="-10" y="-7" width="8" height="13" rx=".8"/><rect x="2" y="-7" width="8" height="13" rx=".8"/><path d="M-6 0q6 9 12-1"/><circle cx="-6" cy="-1" r="1"/><circle cx="6" cy="-2" r="1"/>',
  break: '<path d="M-10 5V0m2 6V-6m3 11v-8m2 6V0m4 5v-7m2 8V-7m3 11v-9m2 7v-3 M-1-9 -4 9"/>',
  gaze: '<path d="m-2 1 6-6 1-3 4-2 1 1-2 4-3 1-6 6q2 4-2 6-4 2-7-1-3-4 0-7 3-2 6 0Z"/><circle cx="-4" cy="4" r="1.5"/>',
  orbit: '<ellipse rx="11" ry="4.6" transform="rotate(-34)"/><circle r="4.4"/><circle cx="7" cy="-7" r="1.6" fill="currentColor" stroke="none"/>',
  desk: '<path d="M-10 6 -6-7h15L7 6Z M-5 3 -2-5 M-1 3l3-8 M3 3l3-8"/><circle cx="-3" cy="-1" r="2.4" fill="currentColor" stroke="none"/>',
  tv: '<rect x="-10" y="-7" width="20" height="13" rx="2.2"/><path d="M-6-2c2-5 4 6 6 2s3-4 6-1 M-4 9h8"/>',
  rig: '<rect x="-10" y="-7" width="9" height="8" rx="1"/><rect x="2" y="1" width="9" height="7" rx="1"/><path d="M-5 2v2h6 M0-3h6v3"/>',
  av: '<rect x="-10" y="-7" width="8" height="14" rx="1"/><rect x="2" y="-7" width="8" height="14" rx="1"/><path d="m-8 1 2-4 2 5 M4 2l2-5 2 4"/>'
}

function element(name, attrs = {}) {
  const result = document.createElementNS(SVG, name)
  for (const [key, value] of Object.entries(attrs)) result.setAttribute(key, value)
  return result
}
const limit = (n, min, max) => Math.max(min, Math.min(max, n))

export function initGraph({projects, edges, onSelect, onEdgeSelect}) {
  const svg = document.getElementById('graph')
  const viewport = document.getElementById('map-viewport')
  const filter = document.getElementById('edge-filter')
  const minus = document.getElementById('zoom-out')
  const plus = document.getElementById('zoom-in')
  const fit = document.getElementById('zoom-fit')
  const projectList = Object.values(projects)
  const nodes = new Map()
  const links = []
  let selected = projects.stitches ? 'stitches' : projectList[0].id
  let tabStop = selected, hovered = null, keyFocus = null, activeEdge = null
  let mode = MODES.includes(filter.value) ? filter.value : 'all'
  let phone = null, width = 900, height = 410, cardScale = 1
  let zoom = 1, left = 0, top = 0
  let positions = {}, gesture = null, blockClick = false

  const wires = element('g', {class:'patch-wires', 'aria-hidden':'true'})
  const sockets = element('g', {class:'patch-sockets'})
  const defs = element('defs')
  const clip = element('clipPath', {id:'specimen-screen'})
  clip.append(element('rect', {x:-47, y:-28, width:94, height:39, rx:2}))
  defs.append(clip)
  const hint = element('desc', {id:'patch-navigation-hint'})
  hint.textContent = 'Move between projects with the arrow keys and select with Enter or Space. Hold Shift and use the arrow keys to move a node. Fit restores the board layout.'
  svg.setAttribute('aria-describedby','patch-navigation-hint')
  svg.replaceChildren(wires, sockets, defs, hint)

  for (const edge of edges) {
    if (!projects[edge.a] || !projects[edge.b]) continue
    const group = element('g', {class:'patch-link '+edge.type})
    const title = element('title')
    title.textContent = edge.note
    const hit = element('path', {class:'patch-wire-hit'})
    const path = element('path', {class:'patch-wire '+edge.type,'data-a':edge.a,'data-b':edge.b})
    const pulse = element('path', {class:'patch-signal', pathLength:100})
    group.append(title, hit, path, pulse)
    group.addEventListener('click', () => { if (!blockClick) onEdgeSelect?.(edge) })
    wires.append(group)
    links.push({edge,group,path,hit,pulse})
  }

  function activate(id) {
    select(id)
    onSelect(id)
  }
  for (const p of projectList) {
    const node = element('g', {
      class:'patch-node', role:'button', tabindex:'-1', focusable:'true',
      'data-project':p.id, 'aria-label':p.title || p.name
    })
    node.style.setProperty('--socket-ink',p.color)
    const title = element('title')
    title.textContent = p.title || p.name
    const body = element('g', {class:'patch-module patch-core'})
    const base = element('path', {class:'patch-shell', d:'M-51-34H46L52-28V30L48 34H-48L-52 30V-30Z'})
    const rim = element('rect', {class:'patch-screen-rim', x:-48, y:-29, width:96, height:41, rx:3})
    const screen = element('image', {class:'patch-screen',href:p.thumbnail || p.cover || '',x:-47,y:-28,width:94,height:39,
      preserveAspectRatio:'xMidYMid slice','clip-path':'url(#specimen-screen)','aria-hidden':'true'})
    const seam = element('path', {class:'patch-seam', d:'M-48 14.5H48'})
    const wideLabel = p.id === 'remote-viewing'
    const glyph = element('g', {class:'patch-glyph', transform:wideLabel ? 'translate(-39 -20) scale(.53)' : 'translate(-37 24) scale(.59)', 'aria-hidden':'true'})
    glyph.innerHTML = GLYPHS[p.id] || GLYPHS.stitches
    if (wideLabel) glyph.prepend(element('circle',{r:14, class:'patch-picture-mark'}))
    const label = element('text', {class:'patch-label',x:wideLabel ? -45 : -26,y:28.6})
    label.textContent = p.name
    if (wideLabel) { label.setAttribute('textLength', '90'); label.setAttribute('lengthAdjust','spacingAndGlyphs') }
    const focus = element('rect', {class:'patch-focus-ring', x:-56,y:-38,width:112,height:76,rx:6})
    const jacks = element('g', {class:'patch-jacks','aria-hidden':'true'})
    for (const [cx,cy] of [[-52,-2],[52,-2],[0,-34],[0,34]]) {
      jacks.append(element('circle',{cx,cy,r:2.0}))
    }
    body.append(base,rim,screen,seam,glyph,label,jacks,focus)
    node.append(title,body)
    sockets.append(node)
    nodes.set(p.id,node)

    node.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch' || gesture?.moved) return
      hovered=p.id
      redraw()
    })
    node.addEventListener('pointerleave', () => {
      if (hovered === p.id) { hovered=null; redraw() }
    })
    node.addEventListener('click', event => {
      if (!blockClick || event.detail === 0) activate(p.id)
    })
    node.addEventListener('focus', () => {
      tabStop=p.id
      if (node.matches?.(':focus-visible')) { keyFocus=p.id; hovered=null }
      redraw()
    })
    node.addEventListener('blur', () => {
      if (keyFocus === p.id) { keyFocus=null; redraw() }
    })
    node.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        activate(p.id)
      } else if (event.key.startsWith('Arrow') || event.key === 'Home' || event.key === 'End') {
        event.preventDefault()
        hovered=null
        keyFocus=p.id
        if (event.shiftKey && direction[event.key]) {
          const [x,y]=positions[p.id], [dx,dy]=direction[event.key]
          moveNode(p.id,x+dx*10/zoom,y+dy*10/zoom)
          reveal(p.id)
          redraw()
        } else navigate(p.id,event.key)
      } else if (['+','=','-'].includes(event.key)) {
        event.preventDefault()
        zoomTo(zoom * (event.key === '-' ? 1/1.35 : 1.35),positions[p.id])
      }
    })
  }

  const direction = {ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}
  function navigate(id,key) {
    let next = key === 'Home' ? (projects.stitches ? 'stitches' : projectList[0].id) :
      key === 'End' ? projectList[projectList.length-1].id : null
    if (!next && direction[key]) {
      const [vx,vy]=direction[key], [x,y]=positions[id]
      let best=Infinity
      for (const [candidate,[cx,cy]] of Object.entries(positions)) {
        const dx=cx-x, dy=cy-y
        if (dx*vx+dy*vy <= 0) continue
        const cost=Math.hypot(dx,dy)+Math.abs(dx*vy-dy*vx)*2.25
        if (cost < best) { best=cost; next=candidate }
      }
    }
    if (next) {
      reveal(next)
      keyFocus=next
      nodes.get(next).focus({preventScroll:true})
    }
  }

  function redraw() {
    const subject=hovered || keyFocus || selected
    const neighbors=new Set()
    for (const {edge,group,path} of links) {
      const visible=mode === 'all' || mode === edge.type
      const direct=visible && (edge.a === subject || edge.b === subject)
      const spotlight=edge === activeEdge && subject === selected
      group.style.display=visible ? '' : 'none'
      group.classList.toggle('direct',direct)
      group.classList.toggle('spotlight',spotlight)
      path.classList.toggle('direct',direct)
      path.classList.toggle('spotlight',spotlight)
      if (direct) {
        const other=edge.a === subject ? edge.b : edge.a
        neighbors.add(other)
        group.style.setProperty('--wire-ink',projects[other].color)
      }
    }
    for (const [id,node] of nodes) {
      node.classList.toggle('selected',id===selected)
      node.classList.toggle('previewed',id===subject && id!==selected)
      node.classList.toggle('neighbor',neighbors.has(id))
      node.setAttribute('aria-pressed',String(id===selected))
      node.setAttribute('tabindex',id===tabStop ? '0' : '-1')
    }
  }
  function select(id) {
    if (!nodes.has(id)) return
    selected=id
    if (!svg.contains?.(document.activeElement)) tabStop=id
    if (zoom>1) reveal(id)
    redraw()
  }
  function setMode(value) {
    mode=MODES.includes(value) ? value : 'all'
    filter.value=mode
    redraw()
  }
  function highlightEdge(edge) {
    activeEdge=edge
    redraw()
  }

  function plug(a,b) {
    const dx=b[0]-a[0], dy=b[1]-a[1]
    if (Math.abs(dx)*34 > Math.abs(dy)*52) return [a[0]+Math.sign(dx)*52*cardScale,a[1]-2*cardScale]
    return [a[0],a[1]+Math.sign(dy)*34*cardScale]
  }
  function drawWires() {
    const occupants=Object.entries(positions)
    for (const {edge,hit,path,pulse} of links) {
      const a=positions[edge.a], b=positions[edge.b]
      const [ax,ay]=plug(a,b), [bx,by]=plug(b,a)
      const dx=bx-ax, dy=by-ay, len=Math.hypot(dx,dy)||1
      const base=(edge.bend || 0)*(phone ? .69 : 1)
      const spread=phone ? 35 : 58
      let best=null, bestScore=Infinity
      // Test a few arcs so a cable can pass around intervening modules.
      for (const offset of [0,spread,-spread,spread*2,-spread*2,spread*3,-spread*3]) {
        const bend=base+offset, cx=(ax+bx)/2-dy/len*bend, cy=(ay+by)/2+dx/len*bend
        let score=Math.abs(offset)*.035
        for (let i=1;i<10;i++) {
          const t=i/10,u=1-t
          const x=u*u*ax+2*u*t*cx+t*t*bx, y=u*u*ay+2*u*t*cy+t*t*by
          if (x<5 || x>width-5 || y<5 || y>height-5) score+=12
          for (const [id,[nx,ny]] of occupants) {
            if (id!==edge.a && id!==edge.b && Math.abs(nx-x)<55*cardScale && Math.abs(ny-y)<37*cardScale) score+=8
          }
        }
        if (score<bestScore) { bestScore=score; best=[cx,cy] }
        if (score===0) break
      }
      const d='M '+ax+' '+ay+' Q '+best[0]+' '+best[1]+' '+bx+' '+by
      hit.setAttribute('d',d); path.setAttribute('d',d); pulse.setAttribute('d',d)
    }
  }
  function drawNode(id) {
    nodes.get(id).setAttribute('transform','translate('+positions[id].join(' ')+') scale('+cardScale+')')
  }
  function moveNode(id,x,y) {
    positions[id]=[limit(x,56*cardScale,width-56*cardScale),limit(y,38*cardScale,height-38*cardScale)]
    drawNode(id)
    drawWires()
  }
  function applyCamera() {
    const w=width/zoom, h=height/zoom
    left=limit(left,0,width-w); top=limit(top,0,height-h)
    svg.setAttribute('viewBox',[left,top,w,h].join(' '))
    viewport.classList.toggle('patch-enlarged',zoom>1.001)
    minus.disabled=zoom<=1.001; plus.disabled=zoom>=MAX_ZOOM-.001
  }
  function reveal(id) {
    if (zoom<=1) return
    const [x,y]=positions[id], w=width/zoom, h=height/zoom
    if (x<left+57*cardScale || x>left+w-57*cardScale || y<top+39*cardScale || y>top+h-39*cardScale) {
      left=x-w/2; top=y-h/2; applyCamera()
    }
  }
  function zoomTo(value,anchor=[left+width/zoom/2,top+height/zoom/2]) {
    const old=zoom
    zoom=limit(value,1,MAX_ZOOM)
    left=anchor[0]-(anchor[0]-left)*old/zoom
    top=anchor[1]-(anchor[1]-top)*old/zoom
    applyCamera()
  }
  function fitAll() {
    zoom=1; left=0; top=0
    const layout = phone ? PHONE : DESKTOP
    for (const p of projectList) {
      positions[p.id]=layout[p.id] ? [...layout[p.id]] : [p.x,p.y]
      drawNode(p.id)
    }
    drawWires()
    applyCamera()
  }
  function layout() {
    const narrow=viewport.clientWidth<605
    if (narrow===phone) return
    phone=narrow
    width=phone ? 344 : 900
    height=phone ? 494 : 410
    cardScale=phone ? .9 : 1
    viewport.classList.toggle('patch-portrait',phone)
    fitAll()
  }
  function mapPoint(x,y) {
    const matrix=svg.getScreenCTM()
    if (!matrix) return [left,top]
    const p=new DOMPoint(x,y).matrixTransform(matrix.inverse())
    return [p.x,p.y]
  }

  svg.addEventListener('pointerdown',event=>{
    if (!event.isPrimary || event.button!==0) return
    const node=event.target.closest('.patch-node')
    const id=node?.dataset.project
    blockClick=false
    keyFocus=null
    gesture={pointer:event.pointerId,id,x:event.clientX,y:event.clientY,left,top,
      start:id ? [...positions[id]] : null, scale:svg.getScreenCTM()?.a || 1, moved:false}
    redraw()
  })
  svg.addEventListener('pointermove',event=>{
    if (!gesture || event.pointerId!==gesture.pointer) return
    const dx=event.clientX-gesture.x, dy=event.clientY-gesture.y
    if (!gesture.moved) {
      if (Math.hypot(dx,dy)<6) return
      // On touch, a vertical gesture scrolls the page even if it starts on a module.
      if (event.pointerType==='touch' && Math.abs(dy)>Math.abs(dx)) return
      if (!gesture.id && zoom<=1) return
      gesture.moved=true; blockClick=true
      hovered=gesture.id || null
      viewport.classList.add('patch-dragging')
      if (gesture.id) nodes.get(gesture.id).classList.add('moving')
      svg.setPointerCapture(event.pointerId)
      redraw()
    }
    if (gesture.id) {
      moveNode(gesture.id,gesture.start[0]+dx/gesture.scale,gesture.start[1]+dy/gesture.scale)
    } else {
      left=gesture.left-dx/gesture.scale; top=gesture.top-dy/gesture.scale
      applyCamera()
    }
  })
  function release(event) {
    if (!gesture || event.pointerId!==gesture.pointer) return
    if (gesture.id) nodes.get(gesture.id).classList.remove('moving')
    if (gesture.moved || event.type==='pointercancel') hovered=null
    gesture=null
    viewport.classList.remove('patch-dragging')
    redraw()
  }
  window.addEventListener('pointerup',release)
  window.addEventListener('pointercancel',release)
  svg.addEventListener('lostpointercapture',release)
  svg.addEventListener('wheel',event=>{
    if (!(event.ctrlKey || event.metaKey)) return
    event.preventDefault()
    zoomTo(zoom*Math.exp(-event.deltaY*.008),mapPoint(event.clientX,event.clientY))
  },{passive:false})
  minus.addEventListener('click',()=>zoomTo(zoom/1.35))
  plus.addEventListener('click',()=>zoomTo(zoom*1.35,positions[selected]))
  fit.addEventListener('click',fitAll)
  filter.addEventListener('change',()=>setMode(filter.value))
  layout()
  redraw()
  new ResizeObserver(layout).observe(viewport)
  return {select,setMode,highlightEdge}
}
