import { links } from "../../data/portfolio";
import { Ticket } from "../Ticket";

export const Home = () => (
  <section id="home" className="flex min-h-dvh items-center pb-16 pt-28">
    <div className="shell grid items-center gap-14 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <p className="text-lg text-muted">
          Hi, I'm Bethany Mills, a full-stack developer in Las Vegas.
        </p>
        <h1 className="mt-4 font-mono text-[clamp(2.125rem,5.4vw,4rem)] font-bold leading-[1.08] tracking-tighter">
          I co-built the platform that sells{" "}
          <span className="text-pink">AREA15's tickets.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          I work across React and TypeScript interfaces, Node.js APIs, SQL
          databases, and the third-party services that hold them together.
        </p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#area15" className="button button-solid">
            See how it works
          </a>
          <a href={links.resume} download className="button button-line">
            Download resume
          </a>
        </div>
      </div>
      <Ticket />
    </div>
  </section>
);
