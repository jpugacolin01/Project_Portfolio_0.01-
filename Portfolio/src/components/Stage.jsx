import { useEffect, useRef, useState } from 'react'
import { asset } from '../data/asset.js'
import { createModelScene } from '../three/modelScene.js'

/*
  <Stage />  The 3D model, fixed behind the whole page.

  stageRef   App moves, scales and fades this element as the page scrolls,
             through the CSS variables --mx (in vw), --ms and --mo.
  onReady    receives the scene controller once the model has loaded
             (see three/modelScene.js), and null when it goes away.
*/
export default function Stage({ stageRef, onReady, reducedMotion }) {
  const canvasRef = useRef(null)
  const [status, setStatus] = useState('loading') // loading | ready | failed

  useEffect(() => {
    let scene = null
    let cancelled = false

    createModelScene(canvasRef.current, { modelUrl: asset('model'), still: reducedMotion })
      .then((created) => {
        if (cancelled) return created.dispose()
        scene = created
        setStatus('ready')
        onReady(scene)
      })
      .catch(() => setStatus('failed'))

    return () => {
      cancelled = true
      scene?.dispose()
      onReady(null)
    }
  }, [onReady, reducedMotion])

  return (
    <div
      ref={stageRef}
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        opacity: 'var(--mo, 1)',
        transform: 'translate3d(calc(var(--mx, 0) * 1vw), 0, 0) scale(var(--ms, 1))',
      }}
    >
      {/* Two faint rings behind the model. */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 aspect-square w-[min(86vw,78vh)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 aspect-square w-[min(58vw,52vh)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/20"
      />

      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${
          status === 'ready' ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {status !== 'ready' && (
        <p className="label absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          {status === 'loading' ? 'Loading the model' : 'The 3D model could not be loaded'}
        </p>
      )}
    </div>
  )
}
