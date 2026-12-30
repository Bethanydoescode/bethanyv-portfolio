import { links } from "../data/portfolio";
import { linkedinQr } from "../data/linkedinQr";

export const Ticket = () => (
  <div className="ticket-wrap mx-auto w-full max-w-sm rotate-2">
    <div className="ticket">
      <div className="p-7">
        <p className="flex justify-between font-mono text-sm font-semibold">
          <span>AREA15 ticketing</span>
          <span>Nov 2026</span>
        </p>
        <p className="mt-10 font-mono text-7xl font-bold leading-none tracking-tighter sm:text-8xl">
          $2.4M
        </p>
        <p className="mt-4 max-w-60 text-lg font-medium leading-snug">
          in ticket sales in the first six weeks after launch
        </p>
      </div>
      <a
        href={links.linkedin}
        target="_blank"
        rel="noreferrer"
        className="ticket-stub flex items-center justify-between gap-4 px-7"
      >
        <span className="leading-snug">
          <span className="block font-mono font-bold">Bethany Mills</span>
          <span className="block text-sm">Scan or tap for LinkedIn</span>
        </span>
        <svg
          viewBox={`-2 -2 ${linkedinQr.size + 4} ${linkedinQr.size + 4}`}
          className="size-24 shrink-0 rounded bg-white"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <path d={linkedinQr.path} fill="#0b080a" />
        </svg>
      </a>
    </div>
  </div>
);
