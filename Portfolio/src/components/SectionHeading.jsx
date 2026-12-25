/*
  The opening of a section: a line that draws across the page as the
  section scrolls in, with the section's number and name above it.

  The line's length follows the scrollbar (App sets --enter on the section,
  0 to 1). The text rises in once (data-reveal, see index.css).
*/
export default function SectionHeading({ number, title }) {
  return (
    <header className="mb-[clamp(2rem,5vw,4rem)]">
      <div data-reveal="rise" className="flex items-baseline justify-between gap-6 pb-4">
        <h2 className="display text-[clamp(2.75rem,8vw,7rem)]">{title}</h2>
        <p className="label">
          {number} / 03
        </p>
      </div>
      <div
        aria-hidden="true"
        className="h-px origin-left bg-ink"
        style={{ transform: 'scaleX(var(--enter, 1))' }}
      />
    </header>
  )
}
