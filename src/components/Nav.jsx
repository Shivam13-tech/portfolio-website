import { useEffect, useRef, useState } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
      if (progressRef.current) progressRef.current.style.width = `${pct}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full max-w-full overflow-x-hidden border-b border-ink-600/70 bg-ink-950/70 backdrop-blur-md">
      <nav className="mx-auto flex w-full max-w-6xl min-w-0 items-center justify-between gap-3 px-4 py-3.5 sm:px-8">
        <button
          onClick={() => scrollTo("top")}
          aria-label="Back to top"
          className="shrink-0 rounded-md border border-ink-600 bg-ink-900 px-3 py-1.5 font-display text-sm font-semibold text-amber-400 transition-colors hover:border-amber-500/60"
        >
          Home
        </button>

        <ul className="hidden items-center gap-8 font-mono text-xs text-muted sm:flex">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => scrollTo(l.id)}
                className="transition-colors hover:text-amber-400"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => scrollTo("contact")}
          className="hidden rounded-md border border-amber-500/70 bg-amber-500/10 px-4 py-1.5 font-mono text-xs text-amber-400 transition-colors hover:bg-amber-500/20 sm:block"
        >
          Get in touch
        </button>

        <button
          onClick={() => setOpen(!open)}
          className="ml-auto flex min-w-[2.5rem] shrink-0 flex-col items-center gap-1.5 sm:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span
            className={`h-px w-6 bg-paper transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-paper transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-px w-6 bg-paper transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <ul className="flex flex-col gap-1 border-t border-ink-600 bg-ink-950/95 px-5 pb-4 font-mono text-sm text-muted sm:hidden">
          {LINKS.map((l) => (
            <li key={l.id}>
              <button
                onClick={() => scrollTo(l.id)}
                className="w-full py-2 text-left"
              >
                {l.label}
              </button>
            </li>
          ))}
          <li>
            <button
              onClick={() => scrollTo("contact")}
              className="w-full py-2 text-left text-amber-400"
            >
              Get in touch
            </button>
          </li>
        </ul>
      )}

      <div className="h-px w-full bg-ink-600/60">
        <div
          ref={progressRef}
          className="h-px bg-amber-500 transition-[width] duration-150 ease-linear"
          style={{ width: "0%" }}
        />
      </div>
    </header>
  );
}
