import { useEffect, useState } from 'react'
import { ArrowUp } from './icons.jsx'

/*
  <BackToTop />  A round glass button that appears once the
  visitor has scrolled past most of the first screen.

  onClick is expected to scroll the page to the top (App passes the
  smooth-scroll function).
*/
export default function BackToTop({ onClick }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.6)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back to top"
      data-cursor="Top"
      // `inert` keeps the hidden button out of the tab order.
      inert={!visible}
      className={`glass fixed right-4 bottom-4 z-40 grid size-12 place-items-center !rounded-full transition-[opacity,transform,background-color,color] duration-500 ease-out hover:!bg-ink hover:text-page lg:right-12 lg:bottom-8 ${
        visible ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <ArrowUp className="size-5" />
    </button>
  )
}
