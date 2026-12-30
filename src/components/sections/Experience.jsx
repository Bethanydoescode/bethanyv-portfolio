import { experience, links } from "../../data/portfolio";

export const Experience = () => (
  <section id="experience" className="section">
    <div className="shell">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className="section-title">Experience</h2>
        <a href={links.resume} download className="button button-line">
          Download resume
        </a>
      </div>
      <ol className="mt-10">
        {experience.map(({ role, company, place, dates, points }) => (
          <li
            key={company}
            className="rise grid gap-3 border-t border-line py-9 md:grid-cols-[14rem_1fr] md:gap-10"
          >
            <p className="font-mono text-sm leading-7 text-pink">{dates}</p>
            <div>
              <h3 className="text-xl font-semibold">{role}</h3>
              <p className="text-muted">
                {company}, {place}
              </p>
              <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-5 marker:text-pink">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
