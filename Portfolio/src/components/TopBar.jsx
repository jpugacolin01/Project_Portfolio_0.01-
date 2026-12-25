import { asset } from '../data/asset.js'
import { PROFILE } from '../data/profile.js'
import { SECTIONS } from '../data/sections.js'

/*
  The bar across the top: logo and "Portfolio", one button per section in a
  glass strip, and a readout of how far apart the model is.

  active      index (in SECTIONS) of the section in view
  onNavigate  called with a section id
  The readout text is written by App on every scroll frame (readoutRef).
*/
export default function TopBar({ active, onNavigate, readoutRef }) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 flex h-14 items-center justify-between gap-3 px-4 lg:top-4 lg:h-auto lg:px-12">
      <button
        type="button"
        onClick={() => onNavigate('top')}
        className="flex min-h-11 items-center gap-3 text-lg font-bold tracking-[-0.02em]"
      >
        {/* The logo file is black; `invert` turns it white. */}
        <img src={asset(PROFILE.logo)} alt="" width="30" height="30" className="size-[30px] invert" />
        <span className="max-sm:sr-only">Portfolio</span>
      </button>

      <nav aria-label="Sections" className="glass flex gap-1 !rounded-[14px] p-[5px]">
        {SECTIONS.map(
          (section, i) =>
            section.label && (
              <button
                key={section.id}
                type="button"
                aria-current={active === i ? 'true' : undefined}
                onClick={() => onNavigate(section.id)}
                className={`h-11 rounded-[9px] px-3.5 text-[15px] transition-colors duration-300 sm:px-5 ${
                  active === i ? 'bg-ink font-bold text-page' : 'font-medium hover:bg-white/12'
                }`}
              >
                {section.label}
              </button>
            ),
        )}
      </nav>

      <p ref={readoutRef} className="label w-[9.5rem] text-right max-lg:hidden">
        Exploded 100%
      </p>
    </header>
  )
}
