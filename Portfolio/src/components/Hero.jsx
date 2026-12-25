import { PROFILE } from '../data/profile.js'

/*
  The opening screen: the model, fully apart, with the name and role set
  large at the bottom left. The lines slide up on load.
*/
export default function Hero({ onNavigate }) {
  return (
    <section id="top" className="relative z-10 flex min-h-[100svh] flex-col justify-end px-4 pb-10 lg:px-12 lg:pb-14">
      <h1 className="display text-[clamp(3.75rem,12vw,11rem)]">
        {PROFILE.name.split(' ').map((word, i) => (
          <span key={word} className="mask block">
            <span className="animate-line-up block" style={{ '--i': i }}>
              {word}
            </span>
          </span>
        ))}
      </h1>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
        <p className="text-[clamp(1.25rem,2.4vw,2rem)] leading-tight font-medium">{PROFILE.role}</p>
        <button type="button" onClick={() => onNavigate('resume')} data-cursor="Scroll" className="label link pb-1">
          Scroll to assemble
        </button>
      </div>
    </section>
  )
}
