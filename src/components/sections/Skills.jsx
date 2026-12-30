import { certifications, education, skills } from "../../data/portfolio";

export const Skills = () => (
  <section id="skills" className="section border-t border-line">
    <div className="shell">
      <h2 className="section-title">Skills and education</h2>
      <dl className="mt-10">
        {skills.map(({ title, items }) => (
          <div
            key={title}
            className="grid gap-2 border-t border-line py-6 md:grid-cols-[14rem_1fr] md:gap-10"
          >
            <dt className="font-semibold">{title}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.9375rem] text-pink">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="text-xl font-semibold">Education</h3>
          <ul className="mt-4 space-y-4">
            {education.map(({ title, detail }) => (
              <li key={title}>
                {title}
                <span className="block text-muted">{detail}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-semibold">Certifications, 2025</h3>
          <ul className="mt-4 space-y-2">
            {certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);
