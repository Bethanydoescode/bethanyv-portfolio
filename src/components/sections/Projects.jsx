import { links, projects } from "../../data/portfolio";
import { TechList } from "../TechList";

const ProjectCard = ({ project }) => {
  const { title, story, tech, image, alt, href, linkLabel } = project;
  return (
    <article className={`rise grid overflow-hidden rounded-lg border border-line bg-surface ${image ? "lg:grid-cols-2" : ""}`}>
      {image && (
        <img
          src={`${import.meta.env.BASE_URL}${image}`}
          alt={alt}
          width="1200"
          height="750"
          loading="lazy"
          className="aspect-video h-full w-full border-b border-line object-cover object-bottom lg:border-b-0 lg:border-r lg:object-left-bottom"
        />
      )}
      <div className="flex flex-col p-6 lg:p-8">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <dl className="mb-6 mt-4 space-y-3">
          {story.map(({ label, text }) => (
            <div key={label}>
              <dt className="font-semibold">{label}</dt>
              <dd className="text-muted">{text}</dd>
            </div>
          ))}
        </dl>
        <TechList items={tech} />
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${linkLabel}: ${title}`}
            className="mt-auto self-start pb-1 pt-6 font-semibold underline decoration-pink decoration-2 underline-offset-4 transition-colors hover:text-pink"
          >
            {linkLabel}
          </a>
        )}
      </div>
    </article>
  );
};

export const Projects = () => (
  <section id="projects" className="section border-t border-line">
    <div className="shell">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className="section-title">Selected projects</h2>
        <a
          href={links.github}
          target="_blank"
          rel="noreferrer"
          className="button button-line"
        >
          More on GitHub
        </a>
      </div>
      <div className="mt-10 grid gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </div>
  </section>
);
