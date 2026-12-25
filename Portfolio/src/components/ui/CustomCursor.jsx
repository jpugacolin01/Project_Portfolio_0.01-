import { useEffect, useRef } from 'react'

/*
  <CustomCursor />  A dot that tracks the mouse exactly, and a ring that
  follows it with a little lag.

  Hover feedback:
    - over any link or button the ring grows
    - an element with data-cursor="Some text" also shows that text in a
      small pill beside the pointer

  It only switches on for a real mouse (not touch screens). With reduced
  motion the ring keeps up with the dot instead of trailing it.
*/
const INTERACTIVE = 'a, button, [data-cursor]'
const FOLLOW = 0.2 // share of the remaining distance the ring covers per frame

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const tagRef = useRef(null) // moves with the ring and carries the label
  const labelRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const dot = dotRef.current
    const ring = ringRef.current
    const tag = tagRef.current
    const label = labelRef.current
    const parts = [dot, ring, tag]
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    document.documentElement.classList.add('has-cursor')

    const mouse = { x: -100, y: -100 } // where the mouse is
    const trail = { x: -100, y: -100 } // where the ring is
    let frame = 0
    let seen = false // the mouse has moved at least once

    const setVisible = (value) => parts.forEach((part) => (part.dataset.visible = value))

    // Runs only while the ring still has distance to cover.
    function follow() {
      const ease = reduced ? 1 : FOLLOW
      trail.x += (mouse.x - trail.x) * ease
      trail.y += (mouse.y - trail.y) * ease
      ring.style.transform = tag.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`

      const settled = Math.abs(mouse.x - trail.x) + Math.abs(mouse.y - trail.y) < 0.1
      frame = settled ? 0 : requestAnimationFrame(follow)
    }

    function onMove(event) {
      mouse.x = event.clientX
      mouse.y = event.clientY
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`

      if (!seen) {
        // First sighting: start the ring at the mouse, not in the corner.
        seen = true
        trail.x = mouse.x
        trail.y = mouse.y
        setVisible('true')
      }
      if (!frame) frame = requestAnimationFrame(follow)
    }

    function onOver(event) {
      const target = event.target.closest?.(INTERACTIVE)
      const text = target?.closest('[data-cursor]')?.dataset.cursor ?? ''
      ring.dataset.state = tag.dataset.state = !target ? 'idle' : text ? 'label' : 'active'
      if (text) label.textContent = text // keep the old text while it fades out
    }

    const hide = () => setVisible('false')
    const show = () => {
      if (seen) setVisible('true')
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.documentElement.addEventListener('mouseleave', hide)
    document.documentElement.addEventListener('mouseenter', show)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.documentElement.removeEventListener('mouseleave', hide)
      document.documentElement.removeEventListener('mouseenter', show)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  const layer =
    'pointer-events-none fixed inset-0 z-[100] hidden [@media(hover:hover)_and_(pointer:fine)]:block'
  const part =
    'absolute top-0 left-0 opacity-0 transition-opacity duration-300 data-[visible=true]:opacity-100'

  return (
    <>
      {/* Ring and dot. They are white, and this whole layer is blended with
          the page in "difference" mode, so they stay visible over both
          dark and light things. */}
      <div aria-hidden="true" className={`${layer} mix-blend-difference`}>
        {/* The outer element is moved by the script; the inner one changes
            size with CSS, so the two never fight over `transform`. */}
        <div ref={ringRef} data-state="idle" data-visible="false" className={`group ${part}`}>
          <div className="size-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white transition-transform duration-300 ease-out group-data-[state=active]:scale-[1.6] group-data-[state=label]:scale-[1.6]" />
        </div>
        <div ref={dotRef} data-visible="false" className={part}>
          <div className="size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
        </div>
      </div>

      {/* The label: a small dark pill just below and to the right of the
          pointer. It sits in its own layer so the blending leaves it alone. */}
      <div aria-hidden="true" className={layer}>
        <div ref={tagRef} data-state="idle" data-visible="false" className={`group ${part}`}>
          <span
            ref={labelRef}
            className="absolute top-5 left-5 origin-top-left scale-75 rounded-full bg-ink px-3 py-1.5 text-xs leading-none font-medium whitespace-nowrap text-paper opacity-0 transition-[opacity,transform] duration-300 ease-out group-data-[state=label]:scale-100 group-data-[state=label]:opacity-100"
          />
        </div>
      </div>
    </>
  )
}
