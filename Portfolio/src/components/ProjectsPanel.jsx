import { useCallback, useEffect, useRef, useState } from 'react'
import { asset } from '../data/asset.js'
import { PARTS, PROJECTS } from '../data/projects.js'
import useImageRatios from '../hooks/useImageRatios.js'
import useMediaQuery from '../hooks/useMediaQuery.js'
import ImageViewer from './ImageViewer.jsx'
import LockedPart from './LockedPart.jsx'
import SectionHeading from './SectionHeading.jsx'
import { Lock } from './ui/icons.jsx'

/*
  The Projects section. Pick a project on the left; its parts
  (Description, Design requirements & analysis, CAD model, Manufacturing
  drawings, Assembly guide, Simulations, PCB design) are tabs on the right. A part a project has nothing for is
  left out. Everything comes from data/projects.js.

  Changing project or tab remounts the content (the `key` below), which
  replays its entrance animation.
*/
export default function ProjectsPanel() {
  const [projectId, setProjectId] = useState(PROJECTS[0].id)
  const [partKey, setPartKey] = useState('description')

  const project = PROJECTS.find((p) => p.id === projectId)
  const parts = PARTS.filter((part) => project[part.key])
  const part = parts.find((p) => p.key === partKey) ?? parts[0] // undefined when a project has no content yet

  function pickProject(id) {
    setProjectId(id)
    setPartKey('description')
  }

  return (
    <section id="projects" className="relative z-10 min-h-[100svh] scroll-mt-20 px-4 py-24 lg:px-12 lg:py-32">
      <SectionHeading number="03" title="Projects" />

      <div className="grid gap-4 lg:grid-cols-[18rem_minmax(0,1fr)] lg:items-start">
        {/* Project list */}
        <ul data-reveal="rise" className="glass flex gap-1 overflow-x-auto p-2 lg:sticky lg:top-28 lg:flex-col">
          {PROJECTS.map((item) => (
            <li key={item.id} className="shrink-0">
              <button
                type="button"
                aria-pressed={item.id === projectId}
                onClick={() => pickProject(item.id)}
                className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl px-4 text-left text-lg font-medium whitespace-nowrap transition-colors duration-300 ${
                  item.id === projectId ? 'bg-ink text-page' : 'hover:bg-white/10'
                }`}
              >
                {item.name}
                {item.status && <span className="font-mono text-xs opacity-80">{item.status}</span>}
              </button>
            </li>
          ))}
        </ul>

        {/* The chosen project */}
        <article data-reveal="rise" style={{ '--i': 1 }} className="glass overflow-hidden">
          <header className="p-6 pb-5 lg:p-8 lg:pb-6">
            <div key={project.id} className="animate-swap">
              <h3 className="display text-[clamp(2.25rem,5vw,4rem)]">{project.name}</h3>
              {project.subtitle && (
                <p className="mt-2 text-[clamp(1.125rem,1.8vw,1.5rem)] font-medium text-soft">{project.subtitle}</p>
              )}
            </div>
            <ul className="mt-4 flex flex-wrap gap-2 empty:hidden">
              {project.tags.map((tag) => (
                <li key={tag} className="rounded-md border border-white/25 px-2.5 py-1 font-mono text-xs">
                  {tag}
                </li>
              ))}
            </ul>
          </header>

          {!part && (
            <p key={project.id} className="animate-swap border-t border-white/15 p-6 text-soft lg:p-8">
              Details for this project are to be added.
            </p>
          )}

          {/* The parts, as tabs */}
          {part && <div role="tablist" aria-label={`${project.name}: parts`} className="flex gap-1 overflow-x-auto border-y border-white/15 px-4 py-2 lg:px-6">
            {parts.map((item, i) => (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={item.key === part.key}
                onClick={() => setPartKey(item.key)}
                className={`flex h-11 shrink-0 items-center gap-2 rounded-lg px-3.5 text-[15px] whitespace-nowrap transition-colors duration-300 ${
                  item.key === part.key ? 'bg-white/15 font-bold' : 'text-soft hover:bg-white/10'
                }`}
              >
                <span className="font-mono text-xs opacity-70">{String(i + 1).padStart(2, '0')}</span>
                {item.label}
                {project[item.key].locked && <Lock className="size-4" />}
              </button>
            ))}
          </div>}

          {part && (
            <div key={`${project.id}-${part.key}`} role="tabpanel" className="animate-swap p-6 lg:p-8">
              {project[part.key].locked ? (
                <LockedPart file={project[part.key].locked}>{(data) => <Part partKey={part.key} data={data} />}</LockedPart>
              ) : (
                <Part partKey={part.key} data={project[part.key]} />
              )}
            </div>
          )}
        </article>
      </div>
    </section>
  )
}

/* One part of a project: text, an optional spec list, then its pictures. */
function Part({ partKey, data }) {
  return (
    <div className="flex flex-col gap-7">
      {data.text && <p className="max-w-[68ch] text-lg leading-normal">{data.text}</p>}

      {data.specs && (
        <dl className="grid gap-x-8 gap-y-4 border-t border-white/15 pt-5 sm:grid-cols-2 xl:grid-cols-4">
          {data.specs.map(([term, detail]) => (
            <div key={term}>
              <dt className="label">{term}</dt>
              <dd className="mt-1 font-medium">{detail}</dd>
            </div>
          ))}
        </dl>
      )}

      {data.video && <Video video={data.video} />}

      {partKey === 'pcb' ? (
        // PCB design runs in order: schematics, routing, the 3D view, the hand-wired prototype, then files to download.
        <>
          <Shots title="Schematics" shots={data.schematics} rows />
          <Shots title="Routing" shots={data.routing} rows />
          <Shots title="3D view" shots={data.view3d} rows />
          <Shots title="Prototype board" shots={data.prototype} rows />
          <Files files={data.files} />
        </>
      ) : (
        <Shots shots={data.shots} />
      )}
    </div>
  )
}

/* A video with its caption. It only downloads when a visitor presses play. */
function Video({ video }) {
  return (
    <figure>
      <video
        src={asset(video.file)}
        poster={asset(video.poster)}
        aria-label={video.caption}
        controls
        muted
        playsInline
        preload="none"
        className="aspect-video w-full rounded-xl border border-white/15 bg-black"
      />
      <figcaption className="mt-2 text-sm text-soft">{video.caption}</figcaption>
    </figure>
  )
}

/* Links that download a part's design files. */
function Files({ files }) {
  if (!files?.length) return null
  return (
    <div>
      <h4 className="label mb-3">Files</h4>
      <ul className="flex flex-wrap gap-3">
        {files.map(([file, label]) => (
          <li key={file}>
            <a href={asset(file)} download className="pill">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

/* Roughly how tall a caption is, as a share of the column width. */
const CAPTION = 0.1

/*
  Split pictures into columns without leaving gaps. Each picture goes into
  whichever column is shortest so far (the left one on a tie), so a tall
  picture gets two or three short ones beside it, and pictures of the same
  shape still read left to right, row by row.
*/
function pack(shots, ratios, count) {
  const columns = Array.from({ length: count }, () => ({ height: 0, items: [] }))
  shots.forEach((shot, i) => {
    const shortest = columns.reduce((a, b) => (b.height < a.height ? b : a))
    shortest.items.push({ shot, ratio: ratios[i], order: i })
    shortest.height += ratios[i] + CAPTION
  })
  return columns
}

/* A picture taller than this (height / width) is too tall to fill the panel's width. */
const TALL = 0.8

/*
  Put pictures in rows of two, in order, with no empty tile. An odd one out
  goes first: the opening picture gets the full width, or, when it is a tall
  one, the opening row holds three.
*/
function toRows(shots, ratios, wide) {
  const tiles = shots.map((shot, order) => ({ shot, ratio: ratios[order], order }))
  if (!wide) return tiles.map((tile) => [tile])
  const rows = []
  if (tiles.length % 2 === 1) rows.push(tiles.splice(0, tiles[0].ratio > TALL ? 3 : 1))
  while (tiles.length) rows.push(tiles.splice(0, 2))
  return rows
}

/*
  Pictures with captions, in columns, or in even rows with `rows`.
  A click opens the picture in the viewer, over the page.
*/
function Shots({ title, shots, rows }) {
  const wide = useMediaQuery('(min-width: 640px)')
  const ratios = useImageRatios((shots ?? []).map(([file]) => asset(file)))
  const [open, setOpen] = useState(null) // which picture the viewer started with, or null when it is closed
  const listRef = useRef(null)
  const lastViewed = useRef(null) // the picture on show when the viewer closed

  const getThumb = useCallback((index) => listRef.current?.querySelector(`[data-shot="${index}"]`), [])
  const closeViewer = useCallback((index) => {
    lastViewed.current = index
    setOpen(null)
  }, [])

  // Once the viewer is gone, focus goes to the picture that was showing.
  useEffect(() => {
    if (open !== null || lastViewed.current === null) return
    getThumb(lastViewed.current)?.focus({ preventScroll: true })
    lastViewed.current = null
  }, [open, getThumb])

  // Ctrl, Shift or middle click still open the file in a tab, as links do.
  function openViewer(event, index) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    setOpen(index)
  }

  if (!shots?.length) return null

  // Nothing shows until the picture shapes are known; that takes a moment at most.
  const columns = ratios && !rows ? pack(shots, ratios, wide && shots.length > 1 ? 2 : 1) : []
  return (
    <div>
      {title && <h4 className="label mb-3">{title}</h4>}
      {rows ? (
        <div ref={listRef} className="flex flex-col gap-4">
          {ratios &&
            toRows(shots, ratios, wide).map((row) => (
              <ul key={row[0].order} className="flex items-start gap-4">
                {row.map((tile) => (
                  // Wider pictures take more of the row, so all the pictures in it end up the same height.
                  <Shot key={tile.order} {...tile} onOpen={openViewer} style={{ flex: `${1 / tile.ratio} 1 0%` }} />
                ))}
              </ul>
            ))}
        </div>
      ) : (
        <div ref={listRef} className="flex items-start gap-4">
          {columns.map((column, c) => (
            <ul key={c} className="flex min-w-0 flex-1 flex-col gap-4">
              {column.items.map((tile) => (
                <Shot key={tile.order} {...tile} onOpen={openViewer} />
              ))}
            </ul>
          ))}
        </div>
      )}

      {open !== null && <ImageViewer shots={shots} start={open} getThumb={getThumb} onClose={closeViewer} />}
    </div>
  )
}

/* One picture tile and its caption. */
function Shot({ shot: [file, caption], ratio, order, onOpen, style }) {
  return (
    <li className="animate-swap min-w-0" style={{ '--i': Math.min(order + 1, 10), ...style }}>
      <a
        href={asset(file)}
        onClick={(event) => onOpen(event, order)}
        aria-haspopup="dialog"
        data-shot={order}
        data-cursor="View"
        className="group block"
      >
        <span className="block overflow-hidden rounded-xl border border-white/15 bg-white">
          <img
            src={asset(file)}
            alt={caption}
            style={{ aspectRatio: 1 / ratio }}
            className="w-full transition-transform duration-700 ease-[var(--ease-flow)] group-hover:scale-[1.03]"
          />
        </span>
        <span className="mt-2 block text-sm text-soft">{caption}</span>
      </a>
    </li>
  )
}
