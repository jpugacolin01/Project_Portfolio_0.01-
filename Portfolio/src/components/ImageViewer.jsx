import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { asset } from '../data/asset.js'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion.js'
import { ChevronLeft, ChevronRight, Close } from './ui/icons.jsx'

/*
  <ImageViewer />  Shows a picture large, over the page, so visitors never
  leave the portfolio. The picture grows out of the thumbnail that was
  clicked and shrinks back into it on closing.

    shots      the set the picture belongs to, as [file, caption]
    start      which one to show first
    getThumb   (index) => the thumbnail element on the page for that picture
    onClose    called when the closing animation is over

  Close: the X, a click beside the picture, or Escape.
  Next / previous: the arrow buttons, the arrow keys, or a swipe.
  Zoom: click the picture, then drag or scroll to move around it.
*/
const GROW = { duration: 550, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' } // same curve as --ease-flow
const ZOOM = 2.2 // zoomed width, compared with the fitted width
const SWIPE = 50 // px a finger has to travel sideways

export default function ImageViewer({ shots, start, getThumb, onClose }) {
  const reducedMotion = usePrefersReducedMotion()
  const [index, setIndex] = useState(start)
  const [zoom, setZoom] = useState(null) // null, or { width, x, y }: x and y say where the picture was clicked, 0 to 1
  const [closing, setClosing] = useState(false)

  const dialogRef = useRef(null)
  const frameRef = useRef(null) // the scrolling area around the picture
  const imageRef = useRef(null)
  const press = useRef(null) // where the pointer went down, and whether it dragged
  const [file, caption] = shots[index]
  const several = shots.length > 1

  const close = useCallback(() => setClosing(true), [])
  const step = useCallback(
    (by) => {
      setZoom(null)
      setIndex((i) => (i + by + shots.length) % shots.length)
    },
    [shots.length],
  )

  // Opening: the picture grows out of its thumbnail.
  useLayoutEffect(() => {
    if (reducedMotion) return
    const image = imageRef.current
    const animation = image.animate([fromThumb(image, getThumb(start)), { transform: 'none', opacity: 1 }], GROW)
    return () => animation.cancel()
    // The empty list is on purpose: this runs once, when the viewer opens.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Closing: fade out while the picture shrinks back, then tell the page.
  useEffect(() => {
    if (!closing) return
    if (reducedMotion) {
      onClose(index)
      return
    }
    const image = imageRef.current
    const timing = { ...GROW, duration: 380, fill: 'forwards' }
    image.animate([{ transform: 'none', opacity: 1 }, fromThumb(image, getThumb(index))], timing)
    const fade = dialogRef.current.animate([{ opacity: 1 }, { opacity: 0 }], { ...timing, easing: 'ease-in' })
    fade.onfinish = () => onClose(index)
    return () => {
      fade.onfinish = null
    }
  }, [closing, reducedMotion, onClose, getThumb, index])

  // While it is open the page behind cannot scroll, be clicked or take focus.
  useEffect(() => {
    const page = document.documentElement
    const root = document.getElementById('root')
    const scrollbar = window.innerWidth - page.clientWidth
    page.style.overflow = 'hidden'
    page.style.paddingRight = `${scrollbar}px` // so the page does not jump sideways
    root.inert = true
    dialogRef.current.focus()
    return () => {
      page.style.overflow = ''
      page.style.paddingRight = ''
      root.inert = false
    }
  }, [])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight' && several && !zoom) step(1)
      if (event.key === 'ArrowLeft' && several && !zoom) step(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close, step, several, zoom])

  // After zooming in, keep the clicked spot in the middle.
  useLayoutEffect(() => {
    if (!zoom) return
    const frame = frameRef.current
    frame.scrollLeft = frame.scrollWidth * zoom.x - frame.clientWidth / 2
    frame.scrollTop = frame.scrollHeight * zoom.y - frame.clientHeight / 2
  }, [zoom])

  function onPointerDown(event) {
    press.current = { x: event.clientX, y: event.clientY, dragged: false }
  }

  function onPointerMove(event) {
    if (!press.current || !event.buttons) return
    if (Math.abs(event.clientX - press.current.x) + Math.abs(event.clientY - press.current.y) > 6) press.current.dragged = true
    // Touch screens already scroll the zoomed picture with a finger.
    if (zoom && event.pointerType === 'mouse') frameRef.current.scrollBy(-event.movementX, -event.movementY)
  }

  function onPointerUp(event) {
    const moved = event.clientX - (press.current?.x ?? event.clientX)
    if (event.pointerType === 'touch' && !zoom && several && Math.abs(moved) > SWIPE) step(moved < 0 ? 1 : -1)
  }

  // A click on the picture zooms; a click beside it closes.
  function onClick(event) {
    if (press.current?.dragged) return
    if (event.target !== imageRef.current) {
      close()
    } else if (zoom) {
      setZoom(null)
    } else {
      const box = imageRef.current.getBoundingClientRect()
      setZoom({
        width: box.width * ZOOM,
        x: (event.clientX - box.left) / box.width,
        y: (event.clientY - box.top) / box.height,
      })
    }
  }

  const button = 'glass grid size-12 shrink-0 place-items-center !rounded-full hover:!bg-ink hover:text-page'

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={caption}
      tabIndex={-1}
      data-lenis-prevent
      className="viewer fixed inset-0 z-[90] flex flex-col outline-none"
    >
      <div
        ref={frameRef}
        data-cursor="Close"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onClick={onClick}
        className={`flex min-h-0 flex-1 ${zoom ? 'overflow-auto overscroll-contain' : 'touch-pinch-zoom overflow-hidden px-4 pt-20 pb-2 lg:px-24'}`}
      >
        {/* `m-auto` centres the picture and still lets every edge be reached when it is zoomed. */}
        <img
          key={file}
          ref={imageRef}
          src={asset(file)}
          alt={caption}
          draggable="false"
          data-cursor={zoom ? 'Zoom out' : 'Zoom in'}
          style={zoom ? { width: zoom.width } : undefined}
          className={`m-auto rounded-xl bg-white select-none ${zoom ? 'max-w-none' : 'max-h-full max-w-full'} ${index === start ? '' : 'animate-swap'}`}
        />
      </div>

      <button type="button" onClick={close} aria-label="Close picture" className={`${button} absolute top-4 right-4 lg:top-6 lg:right-6`}>
        <Close className="size-5" />
      </button>

      {/* Caption, position in the set, and the arrows */}
      <div className="flex items-center justify-center gap-3 px-4 pt-3 pb-4 lg:pb-6">
        {several && (
          <button type="button" onClick={() => step(-1)} aria-label="Previous picture" className={button}>
            <ChevronLeft className="size-5" />
          </button>
        )}
        <p aria-live="polite" className="glass flex min-h-12 min-w-0 items-center gap-4 px-5 py-2.5 text-sm">
          <span>{caption}</span>
          {several && (
            <span className="label shrink-0">
              {index + 1} / {shots.length}
            </span>
          )}
        </p>
        {several && (
          <button type="button" onClick={() => step(1)} aria-label="Next picture" className={button}>
            <ChevronRight className="size-5" />
          </button>
        )}
      </div>
    </div>,
    document.body,
  )
}

/* The animation state in which `image` sits exactly over its thumbnail. */
function fromThumb(image, thumb) {
  const to = image.getBoundingClientRect()
  const from = thumb?.getBoundingClientRect()
  const onScreen = from && from.bottom > 0 && from.top < window.innerHeight
  if (!onScreen || !to.width) return { transform: 'scale(0.94)', opacity: 0 }
  const x = from.left + from.width / 2 - (to.left + to.width / 2)
  const y = from.top + from.height / 2 - (to.top + to.height / 2)
  return { transform: `translate(${x}px, ${y}px) scale(${from.width / to.width})`, opacity: 0.4 }
}
