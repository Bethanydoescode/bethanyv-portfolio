import { area15 } from "../../data/portfolio";
import { TechList } from "../TechList";

const FlowStep = ({ title, items, highlight }) => (
  <div
    className={`flex-1 rounded-lg border p-5 ${
      highlight ? "border-pink bg-pink text-ink" : "border-line bg-ink"
    }`}
  >
    <h4 className="font-mono text-sm font-bold">{title}</h4>
    <ul className="mt-3 space-y-1">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  </div>
);

const Connector = () => (
  <div
    aria-hidden="true"
    className="mx-auto h-8 w-0.5 bg-pink md:mx-0 md:h-0.5 md:w-12 md:self-center"
  />
);

export const Area15 = () => (
  <section id="area15" className="section border-y border-line bg-surface">
    <div className="shell">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="section-title">AREA15 ticketing platform</h2>
          <p className="mt-5 text-lg text-muted">
            AREA15 is an immersive entertainment district in Las Vegas. With one
            other developer, I built the platform that sells its tickets online
            and on site. It launched in November 2026, and I now maintain it in
            production.
          </p>
          <a
            href={area15.url}
            target="_blank"
            rel="noreferrer"
            className="button button-line mt-7"
          >
            Visit AREA15.com
          </a>
        </div>
        <img
          src={`${import.meta.env.BASE_URL}${area15.image}`}
          alt="AREA15.com homepage with ticket and event links"
          width="1200"
          height="750"
          loading="lazy"
          className="rise w-full rounded-lg border border-line"
        />
      </div>

      <dl className="mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4">
        {area15.stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="mt-2 max-w-56 text-muted">{label}</dt>
            <dd className="font-mono text-5xl font-bold tracking-tighter text-pink">
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-20 font-mono text-2xl font-bold">What I worked on</h3>
      <div className="mt-6 grid gap-x-12 md:grid-cols-2">
        {area15.parts.map(({ title, body, tech }) => (
          <div key={title} className="border-t border-line py-7">
            <h4 className="text-xl font-semibold">{title}</h4>
            <p className="mb-4 mt-2 text-muted">{body}</p>
            <TechList items={tech} />
          </div>
        ))}
      </div>

      <h3 className="mt-14 font-mono text-2xl font-bold">
        One API, online and on site
      </h3>
      <div className="rise mt-6 flex flex-col md:flex-row">
        <FlowStep title="Where people use it" items={area15.flow.clients} />
        <Connector />
        <FlowStep title="Serverless REST API" items={area15.flow.api} highlight />
        <Connector />
        <FlowStep title="What it connects to" items={area15.flow.services} />
      </div>

      <h3 className="mt-20 font-mono text-2xl font-bold">Also at AREA15</h3>
      <div className="mt-6 grid gap-8 md:grid-cols-3">
        {area15.also.map(({ title, body }) => (
          <div key={title}>
            <h4 className="text-lg font-semibold">{title}</h4>
            <p className="mt-2 text-muted">{body}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
