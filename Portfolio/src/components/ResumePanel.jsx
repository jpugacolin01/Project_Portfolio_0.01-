import { asset } from '../data/asset.js'
import { EDUCATION, EXPERIENCE, RESUME_PDF, SKILLS } from '../data/resume.js'
import SectionHeading from './SectionHeading.jsx'

/*
  The Resume section, in three sub-sections: Experience (every role with
  its points), Education, and Skills grouped by area, then the PDF. The
  model sits to the right of it on wide screens.
  Content comes from data/resume.js.
*/
export default function ResumePanel() {
  return (
    <section id="resume" className="relative z-10 min-h-[100svh] scroll-mt-20 px-4 py-24 lg:px-12 lg:py-32">
      <SectionHeading number="01" title="Resume" />

      <div className="flex flex-col gap-10 lg:w-[56%]">
        {/* Experience: one panel per role */}
        <div className="flex flex-col gap-4">
          <h3 data-reveal="rise" className="label">
            Experience
          </h3>
          {EXPERIENCE.map((job, i) => (
            <article key={job.company} data-reveal="rise" style={{ '--i': i }} className="glass p-6 lg:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h4 className="text-2xl leading-tight font-bold tracking-[-0.03em]">{job.company}</h4>
                <p className="label">{job.dates}</p>
              </div>
              <p className="mt-1 text-lg text-soft">
                {job.title}, {job.place}
              </p>
              <ul className="mt-4 grid gap-2.5 leading-snug text-soft">
                {job.points.map((point) => (
                  <li key={point} className="border-l border-white/30 pl-4">
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Education */}
        <div className="flex flex-col gap-4">
          <h3 data-reveal="rise" className="label">
            Education
          </h3>
          <article data-reveal="rise" className="glass p-6 lg:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h4 className="text-2xl leading-tight font-bold tracking-[-0.03em]">{EDUCATION.school}</h4>
              <p className="label">{EDUCATION.date}</p>
            </div>
            <p className="mt-1 text-lg text-soft">{EDUCATION.degree}</p>
            <p className="mt-3 border-l border-white/30 pl-4 leading-snug text-soft">{EDUCATION.note}</p>
          </article>
        </div>

        {/* Skills: one row per group, from SKILLS in data/resume.js */}
        <div className="flex flex-col gap-4">
          <h3 data-reveal="rise" className="label">
            Skills
          </h3>
          <dl data-reveal="rise" className="glass divide-y divide-white/15 px-6 lg:px-7">
            {SKILLS.map(([group, items]) => (
              <div key={group} className="grid gap-x-6 gap-y-2.5 py-5 sm:grid-cols-[11rem_minmax(0,1fr)]">
                <dt className="font-bold tracking-[-0.01em]">{group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <li key={item} className="rounded-md border border-white/25 px-2.5 py-1 font-mono text-xs">
                        {item}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <a
          href={asset(RESUME_PDF)}
          target="_blank"
          rel="noopener"
          data-reveal="rise"
          data-cursor="Open"
          className="pill h-12 self-start font-medium"
        >
          Resume (PDF)
        </a>
      </div>
    </section>
  )
}
