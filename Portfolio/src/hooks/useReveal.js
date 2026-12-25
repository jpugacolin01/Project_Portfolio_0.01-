import { useEffect } from 'react'

/*
  Scroll reveals.

  Every element with a data-reveal attribute starts in a "before" state (set
  in index.css). The first time it scrolls into view, this hook adds a
  data-in attribute and the CSS moves it into place. It happens once per
  element; scrolling back up does not replay it.

  Call it once, from App.
*/
export default function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-in', '')
          observer.unobserve(entry.target)
        }
      },
      {
        // Bottom: wait until the element is a little way into the screen.
        // Top: the huge margin counts everything above the screen as seen,
        // so a page reloaded halfway down has nothing hidden above it.
        rootMargin: '100000px 0px -10% 0px',
      },
    )

    for (const element of document.querySelectorAll('[data-reveal]')) observer.observe(element)
    return () => observer.disconnect()
  }, [])
}
