import { useEffect, useState } from 'react'

/*
  Follows the scroll position through the page's sections.

  ids       the section ids, in page order
  onFrame   called on every scroll frame with `enter`: one number per
            section after the first, from 0 (that section has not reached
            the bottom of the screen yet) to 1 (it fills the screen)

  Returns the index of the section in view.
*/
export default function usePageProgress(ids, onFrame) {
  const [active, setActive] = useState(0)

  useEffect(() => {
    let frame = 0

    function update() {
      frame = 0
      const screen = window.innerHeight
      const enter = ids.slice(1).map((id) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? screen
        return Math.min(1, Math.max(0, (screen - top) / screen))
      })
      onFrame?.(enter)
      setActive(enter.filter((e) => e > 0.5).length)
    }

    // At most one measurement per frame, however many scroll events arrive.
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [ids, onFrame])

  return active
}
