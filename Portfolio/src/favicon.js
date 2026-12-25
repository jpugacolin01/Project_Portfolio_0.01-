import LOGO from './data/logoOutline.js'

/*
  The animated tab icon.

  The page starts with a still icon (public/favicon.svg, linked in
  index.html). While this tab is the one being looked at, startFavicon()
  redraws the same logo on a small canvas many times a second and hands each
  frame to the browser as the icon:

    1. the outline of the J draws itself on,
    2. the loose pixels fly in from the top left and settle,
    3. it holds, then the pixels drift off, the line runs out, and it loops.

  It stops, and the still icon comes back, whenever the tab is in the
  background (browsers slow timers there, so it would only stutter). Visitors
  who ask for less motion, and browsers that ignore icon changes (Safari),
  simply keep the still icon.
*/

const PIXELS = 64 // size of the icon we draw, in real pixels
const FRAMES_PER_SECOND = 20
const CORNER = 104 // rounding of the tile, in the logo's 512 box
const TILE = '#fff' // tile colour
const INK = '#000' // colour of the outline and pixels

// The loop, in seconds.
const DRAW = 1.7 // outline draws on
const SETTLE = 1.1 // pixels fly in (starts part-way through DRAW)
const SETTLE_AT = 0.7
const HOLD = 4.5 // finished logo stays put
const LEAVE = 0.9 // pixels drift off and the line runs out
const LOOP = DRAW + SETTLE * 0.5 + HOLD + LEAVE

const clamp = (v) => Math.min(1, Math.max(0, v))
const easeOut = (t) => 1 - (1 - t) ** 3
const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

export default function startFavicon() {
  const link = document.querySelector('link[rel="icon"]')
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  if (!link || !ctx || typeof Path2D === 'undefined') return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const still = { href: link.href, type: link.type }
  const outline = new Path2D(LOGO.outline)
  canvas.width = canvas.height = PIXELS

  /* Draw the icon as it looks `time` seconds into the loop. */
  function draw(time) {
    const leaving = clamp((time - (LOOP - LEAVE)) / LEAVE) // 0 until the end, then 0 to 1
    const drawn = easeInOut(clamp(time / DRAW)) * (1 - easeInOut(leaving))

    ctx.setTransform(PIXELS / LOGO.size, 0, 0, PIXELS / LOGO.size, 0, 0)
    ctx.clearRect(0, 0, LOGO.size, LOGO.size)

    // white rounded tile
    ctx.fillStyle = TILE
    ctx.beginPath()
    ctx.moveTo(CORNER, 0)
    ctx.arcTo(LOGO.size, 0, LOGO.size, LOGO.size, CORNER)
    ctx.arcTo(LOGO.size, LOGO.size, 0, LOGO.size, CORNER)
    ctx.arcTo(0, LOGO.size, 0, 0, CORNER)
    ctx.arcTo(0, 0, LOGO.size, 0, CORNER)
    ctx.fill()

    // the outline, shown only as far as it has been drawn
    if (drawn > 0) {
      ctx.strokeStyle = INK
      ctx.lineWidth = LOGO.stroke
      ctx.lineJoin = 'round'
      ctx.setLineDash([LOGO.length, LOGO.length])
      ctx.lineDashOffset = LOGO.length * (1 - drawn)
      ctx.stroke(outline)
    }

    // the loose pixels, one after another
    ctx.fillStyle = INK
    LOGO.pixels.forEach(([x, y, width, height], i) => {
      const delay = (i / LOGO.pixels.length) * SETTLE * 0.5
      const arrived = easeOut(clamp((time - SETTLE_AT - delay) / (SETTLE * 0.5)))
      const here = arrived * (1 - easeInOut(leaving)) // 0 = far away, 1 = in place
      if (here <= 0) return
      ctx.globalAlpha = here
      ctx.fillRect(x - (1 - here) * 150, y - (1 - here) * 90, width, height)
    })
    ctx.globalAlpha = 1
  }

  let timer = 0
  let startedAt = 0

  function tick() {
    draw(((performance.now() - startedAt) / 1000) % LOOP)
    link.type = 'image/png'
    link.href = canvas.toDataURL('image/png')
  }

  function play() {
    if (timer) return
    startedAt = performance.now()
    timer = window.setInterval(tick, 1000 / FRAMES_PER_SECOND)
  }

  function rest() {
    window.clearInterval(timer)
    timer = 0
    link.type = still.type
    link.href = still.href
  }

  document.addEventListener('visibilitychange', () => (document.hidden ? rest() : play()))
  if (!document.hidden) play()
}
