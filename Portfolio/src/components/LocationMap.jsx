import { PROFILE } from '../data/profile.js'
import MAP from '../data/sanJoseMap.js'

/*
  "Current location": a line map of San Jose in the same white-on-black
  drawing style as the 3D model.

  The drawing itself is one SVG built from data/sanJoseMap.js (city limits,
  bay, roads). Everything with text (place names, route numbers, the marker)
  is ordinary HTML laid over it, positioned in percent, so the type stays the
  same size on a phone as on a desktop while the drawing scales.

  The entrance (the drawing opening outward from the marker, then the names
  fading in) is CSS: see `.map-wipe` and `.map-names` in index.css.
*/

const MAPS_LINK = 'https://www.google.com/maps/place/San+Jose,+CA'
const DOWNTOWN = '37.3382° N, 121.8863° W'
const SCALE_MILES = 5

/* A position in the drawing's box, as CSS left / top in percent. */
const at = (x, y) => ({ left: `${(x / MAP.width) * 100}%`, top: `${(y / MAP.height) * 100}%` })

/* Every line keeps its thickness in screen pixels however the map is scaled. */
const line = { fill: 'none', stroke: '#fff', vectorEffect: 'non-scaling-stroke' }
const halo = '[text-shadow:0_0_3px_#000,0_0_6px_#000]' // keeps names readable over lines

export default function LocationMap({ className = '' }) {
  const marker = at(MAP.marker.x, MAP.marker.y)

  return (
    <div data-reveal="rise" style={{ '--i': 1 }} className={`glass @container overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-4 p-6 lg:p-8">
        <div>
          <p className="label">Current location</p>
          <h3 className="display mt-2 text-[clamp(1.75rem,3vw,2.5rem)]">{PROFILE.location}</h3>
        </div>
        <a href={MAPS_LINK} target="_blank" rel="noopener" data-cursor="Open" className="pill h-12 font-medium">
          Open in Maps
        </a>
      </div>

      <figure
        className="relative border-y border-white/15"
        style={{ aspectRatio: `${MAP.width} / ${MAP.height}`, '--mx': marker.left, '--my': marker.top }}
      >
        <figcaption className="sr-only">
          Line map of San Jose, California, with its city limits, freeways and the neighbouring cities.
        </figcaption>

        <svg
          viewBox={`0 0 ${MAP.width} ${MAP.height}`}
          aria-hidden="true"
          className="map-wipe absolute inset-0 h-full w-full"
        >
          <defs>
            {/* fine horizontal hatching for water */}
            <pattern id="map-water" width="7" height="7" patternUnits="userSpaceOnUse">
              <path d="M0 3.5H7" stroke="#fff" strokeOpacity="0.35" />
            </pattern>
          </defs>

          {/* latitude and longitude grid, every 0.1 degree */}
          <g {...line} strokeOpacity="0.08">
            {MAP.graticule.lon.map(({ x }) => (
              <path key={x} d={`M${x} 0V${MAP.height}`} />
            ))}
            {MAP.graticule.lat.map(({ y }) => (
              <path key={y} d={`M0 ${y}H${MAP.width}`} />
            ))}
          </g>

          <path d={MAP.water} fill="url(#map-water)" stroke="#fff" strokeOpacity="0.45" vectorEffect="non-scaling-stroke" />

          {/* limits of the neighbouring cities, then roads from minor to freeway */}
          <path d={MAP.neighbours} {...line} strokeOpacity="0.13" className="max-sm:hidden" />
          <path d={MAP.roads.minor} {...line} strokeOpacity="0.2" className="max-sm:hidden" />
          <path d={MAP.roads.major} {...line} strokeOpacity="0.4" />
          <path d={MAP.roads.freeway} {...line} strokeOpacity="0.85" strokeWidth="1.5" />

          {/* San Jose city limits */}
          <path
            d={MAP.city}
            fill="#fff"
            fillOpacity="0.07"
            fillRule="evenodd"
            stroke="#fff"
            strokeWidth="1.6"
            strokeDasharray="0.1 4.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* cross-hair through downtown */}
          <path
            d={`M${MAP.marker.x} 0V${MAP.height}M0 ${MAP.marker.y}H${MAP.width}`}
            {...line}
            strokeOpacity="0.3"
            strokeDasharray="2 7"
          />
        </svg>

        <div className="map-names pointer-events-none absolute inset-0 font-mono text-[10px] sm:text-[11px]">
          {/* grid values along the top and right edges */}
          {MAP.graticule.lon.map(({ v, x }) => (
            <span key={v} style={at(x, 0)} className="absolute mt-1.5 ml-1.5 text-white/45 max-sm:hidden">
              {Math.abs(v).toFixed(1)}° W
            </span>
          ))}
          {MAP.graticule.lat.map(({ v, y }) => (
            <span key={v} style={{ top: at(0, y).top }} className="absolute right-2 mt-1 text-white/45 max-sm:hidden">
              {v.toFixed(1)}° N
            </span>
          ))}

          {/* mountain ranges, set along their run */}
          {MAP.regions.map(({ name, x, y, turn }) => (
            <span
              key={name}
              style={{ ...at(x, y), transform: `translate(-50%, -50%) rotate(${turn}deg)` }}
              className="absolute tracking-[0.2em] whitespace-nowrap text-white/50 max-sm:hidden"
            >
              {name}
            </span>
          ))}

          {/* neighbouring cities */}
          {MAP.labels.map(({ name, x, y, wideOnly }) => (
            <span
              key={name}
              style={at(x, y)}
              className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-soft ${halo} ${wideOnly ? 'max-sm:hidden' : ''}`}
            >
              {name}
            </span>
          ))}

          {/* route numbers */}
          {MAP.shields.map(({ n, x, y }) => (
            <span
              key={n}
              style={at(x, y)}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-[5px] border border-white/60 bg-black px-1.5 leading-[1.5] text-white"
            >
              {n}
            </span>
          ))}

          {/* downtown marker */}
          <span style={marker} className="absolute">
            <span className="map-pulse absolute -top-2.5 -left-2.5 size-5 rounded-full border border-white" />
            <span className="absolute -top-1 -left-1 size-2 rounded-full bg-white" />
            <span className={`absolute top-2 left-3 font-display text-base font-bold tracking-[-0.02em] whitespace-nowrap ${halo}`}>
              San Jose
            </span>
          </span>
        </div>
      </figure>

      <div className="label flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-4 lg:px-8">
        <span>Downtown {DOWNTOWN}</span>
        {/* scale bar: SCALE_MILES at the map's current size (cqw = percent of the panel's width) */}
        <span className="flex items-center gap-3">
          <span className="h-2 border-x border-b border-white/70" style={{ width: `${((SCALE_MILES * MAP.pxPerMile) / MAP.width) * 100}cqw` }} />
          <span className="whitespace-nowrap">{SCALE_MILES} mi</span>
        </span>
      </div>
    </div>
  )
}
