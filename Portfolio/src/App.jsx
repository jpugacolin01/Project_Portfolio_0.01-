import { useCallback, useEffect, useRef } from 'react'
import AboutPanel from './components/AboutPanel.jsx'
import Hero from './components/Hero.jsx'
import ProjectsPanel from './components/ProjectsPanel.jsx'
import ResumePanel from './components/ResumePanel.jsx'
import Stage from './components/Stage.jsx'
import TopBar from './components/TopBar.jsx'
import BackToTop from './components/ui/BackToTop.jsx'
import CustomCursor from './components/ui/CustomCursor.jsx'
import { PHONE_MODEL, SECTIONS } from './data/sections.js'
import usePageProgress from './hooks/usePageProgress.js'
import usePrefersReducedMotion from './hooks/usePrefersReducedMotion.js'
import useReveal from './hooks/useReveal.js'
import useSmoothScroll from './hooks/useSmoothScroll.js'

/*
  One page: the opening screen, then Resume, About me and Projects.

  The 3D model is fixed behind everything. Each section says what the model
  should be doing while it is on screen (data/sections.js): how far apart
  its parts are, where it sits, how strongly it shows. As the next section
  scrolls in, the model glides from one state to the next. That, the line
  that draws under each section title, and the panels rising in are the
  transitions between sections.
*/
const IDS = SECTIONS.map((section) => section.id)
const WIDE = '(min-width: 1024px)' // Tailwind's `lg`

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const scrollTo = useSmoothScroll({ enabled: !reducedMotion })
  useReveal()

  const sceneRef = useRef(null) // the 3D scene controller, once loaded
  const stageRef = useRef(null) // the element that holds the canvas
  const readoutRef = useRef(null) // "Exploded NN%" in the top bar
  const lastEnter = useRef([])

  // Runs on every scroll frame. `enter[i]` is how far section i+1 has come
  // onto the screen, 0 to 1.
  const onFrame = useCallback(
    (enter) => {
      lastEnter.current = enter
      const wide = window.matchMedia(WIDE).matches

      // Start from the first section's state and blend toward each later
      // section by how far it has come in.
      const model = { ...SECTIONS[0].model }
      enter.forEach((amount, i) => {
        const next = SECTIONS[i + 1].model
        const t = smoothstep(amount, 0.1, 0.95)
        for (const key of Object.keys(model)) model[key] += (next[key] - model[key]) * t
        // The line under each section title draws in with the section.
        document.getElementById(IDS[i + 1])?.style.setProperty('--enter', smoothstep(amount, 0.2, 1).toFixed(3))
      })

      if (!wide) {
        model.x = PHONE_MODEL.x
        model.opacity = Math.min(model.opacity, 1 - (1 - PHONE_MODEL.opacityBehindText) * smoothstep(enter[0] ?? 0, 0.2, 0.9))
      }
      if (reducedMotion) Object.assign(model, { x: 0, scale: 1, explode: 0 })

      const stage = stageRef.current
      if (stage) {
        stage.style.setProperty('--mx', (model.x * 100).toFixed(2))
        stage.style.setProperty('--ms', model.scale.toFixed(3))
        stage.style.setProperty('--mo', model.opacity.toFixed(3))
      }
      sceneRef.current?.setExplode(model.explode)
      sceneRef.current?.setSpin(enter.reduce((sum, amount) => sum + amount, 0) * 0.55)
      if (readoutRef.current) readoutRef.current.textContent = `Exploded ${Math.round(model.explode * 100)}%`
    },
    [reducedMotion],
  )
  const active = usePageProgress(IDS, onFrame)

  const onSceneReady = useCallback(
    (scene) => {
      sceneRef.current = scene
      if (scene) onFrame(lastEnter.current)
    },
    [onFrame],
  )

  // The model leans a little toward the mouse.
  useEffect(() => {
    const onMove = (event) =>
      sceneRef.current?.setPointer((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1)
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const goTo = useCallback(
    (id) => {
      const target = id === 'top' ? 0 : document.getElementById(id)
      if (target !== null) scrollTo(target)
    },
    [scrollTo],
  )

  return (
    <>
      <TopBar active={active} onNavigate={goTo} readoutRef={readoutRef} />
      <Stage stageRef={stageRef} onReady={onSceneReady} reducedMotion={reducedMotion} />

      <main>
        <Hero onNavigate={goTo} />
        <ResumePanel />
        <AboutPanel />
        <ProjectsPanel />
      </main>

      <BackToTop onClick={() => goTo('top')} />
      <CustomCursor />
    </>
  )
}

// 0 below `from`, 1 above `to`, a smooth S-curve in between.
function smoothstep(x, from, to) {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)))
  return t * t * (3 - 2 * t)
}
