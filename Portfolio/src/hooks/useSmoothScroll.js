import { useCallback, useEffect, useRef } from 'react'
import Lenis from 'lenis'

/*
  Smooth scrolling with Lenis.

  enabled: false turns Lenis off (reduced motion) and leaves native scrolling.
  Returns scrollTo(target): target is a pixel offset or an element. It works
  whether or not Lenis is running.
*/
export default function useSmoothScroll({ enabled }) {
  const lenisRef = useRef(null)

  // Create Lenis once, and remove it again on unmount or when disabled.
  useEffect(() => {
    if (!enabled) return
    const lenis = new Lenis({ autoRaf: true })
    lenisRef.current = lenis
    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [enabled])

  return useCallback((target) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target)
    } else if (typeof target === 'number') {
      window.scrollTo(0, target)
    } else {
      target.scrollIntoView()
    }
  }, [])
}
