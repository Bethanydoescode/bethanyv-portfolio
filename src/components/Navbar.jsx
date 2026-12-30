import { useEffect, useRef, useState } from "react";
import { navItems } from "../data/portfolio";
import { SocialLinks } from "./SocialLinks";

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="fixed top-0 z-40 w-full border-b border-line bg-ink/90 backdrop-blur-md">
      <nav aria-label="Main" className="shell">
        <div className="flex h-16 items-center justify-between">
          <a href="#home" className="py-2 font-mono text-lg font-bold">
            Bethany<span className="text-pink">.doescode</span>
          </a>

          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="-mr-3 min-h-11 cursor-pointer px-3 font-mono text-sm font-semibold text-pink lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map(({ label, id }) => (
              <a
                key={id}
                href={`#${id}`}
                className="py-2 text-[0.9375rem] transition-colors hover:text-pink"
              >
                {label}
              </a>
            ))}
            <SocialLinks />
          </div>
        </div>

        <div
          id="mobile-menu"
          hidden={!open}
          className="border-t border-line py-4 lg:hidden"
        >
          {navItems.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
              className="block py-3 font-mono text-xl font-semibold"
            >
              {label}
            </a>
          ))}
          <div className="-ml-3 mt-2">
            <SocialLinks />
          </div>
        </div>
      </nav>
    </header>
  );
};
