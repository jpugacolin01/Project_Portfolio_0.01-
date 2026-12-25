import { asset } from '../data/asset.js'
import { PROFILE } from '../data/profile.js'
import LocationMap from './LocationMap.jsx'
import SectionHeading from './SectionHeading.jsx'

/*
  The About me section: portrait, statement and ways to get in touch, with
  the "Current location" map under it. Both panels sit on the right; the
  model moves to the left of them.
*/
export default function AboutPanel() {
  return (
    <section id="about" className="relative z-10 min-h-[100svh] scroll-mt-20 px-4 py-24 lg:px-12 lg:py-32">
      <SectionHeading number="02" title="About me" />

      <div data-reveal="rise" className="glass flex flex-col gap-7 p-6 sm:flex-row lg:ml-auto lg:w-[54%] lg:p-8">
        <img
          src={asset(PROFILE.photo)}
          alt={`Portrait of ${PROFILE.name}`}
          width="460"
          height="460"
          className="aspect-[4/5] w-40 shrink-0 self-start rounded-xl object-cover grayscale sm:w-48"
        />
        <div className="flex flex-col gap-5">
          <p className="text-[clamp(1.375rem,2.2vw,1.875rem)] leading-[1.2] font-medium tracking-[-0.02em]">
            I design machines that sense, balance and move, from the first sketch to drawings a shop
            can build from.
          </p>
          <p className="leading-normal text-soft">
            I am a mechanical and mechatronics design engineer in {PROFILE.location}. My work covers
            enclosures, sheet metal, machined parts, circuit boards and controls.
          </p>
          <ul className="mt-1 flex flex-wrap gap-2.5">
            <li>
              <a href={`mailto:${PROFILE.email}`} data-cursor="Email" className="pill pill-solid h-12 font-bold">
                {PROFILE.email}
              </a>
            </li>
            {PROFILE.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener" className="pill h-12 font-medium">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <LocationMap className="mt-4 lg:ml-auto lg:w-[54%]" />
    </section>
  )
}
