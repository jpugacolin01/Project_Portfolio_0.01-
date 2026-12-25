import { useEffect, useState } from 'react'

const FALLBACK = 2 / 3 // used for a picture that fails to load
const known = new Map() // url -> height / width, kept for the whole visit

/* Load a picture just far enough to learn its shape. */
function measure(url) {
  if (known.has(url)) return Promise.resolve()
  return new Promise((resolve) => {
    const image = new Image()
    image.onload = () => {
      known.set(url, image.naturalHeight / image.naturalWidth)
      resolve()
    }
    image.onerror = () => {
      known.set(url, FALLBACK)
      resolve()
    }
    image.src = url
  })
}

/*
  The height / width of each picture in `urls`, in the same order.
  Returns null until every one has been measured, so the caller can lay
  the pictures out once instead of shuffling them as they arrive.
*/
export default function useImageRatios(urls) {
  const [, redraw] = useState(0)
  const key = urls.join('|')

  useEffect(() => {
    let live = true
    Promise.all(key.split('|').map(measure)).then(() => live && redraw((n) => n + 1))
    return () => {
      live = false
    }
  }, [key])

  return urls.every((url) => known.has(url)) ? urls.map((url) => known.get(url)) : null
}
