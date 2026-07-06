import { useRef } from "react";
import { profile } from "../data.js";
import { useReveal } from "../hooks/useRevealGroup.js";
import Magnetic from "../components/Magnetic.jsx";

const LINKS = [
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
];

export default function Contact() {
  const ref = useRef(null);
  useReveal(ref, { y: 24 });

  return (
    <section id="contact" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div
        ref={ref}
        className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-ink-600 bg-ink-900/50 px-6 py-16 text-center sm:px-16 sm:py-20"
      >
        <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-amber-500/10 blur-3xl" />

        <h2 className="font-display relative text-3xl font-semibold tracking-tight text-paper sm:text-5xl">
          Let's build something worth shipping.
        </h2>
        <p className="relative mx-auto mt-4 max-w-md text-sm text-muted sm:text-base">
          Open to full-stack roles and select freelance builds. Fastest way to
          reach me is email.
        </p>

        <div className="relative mt-10 flex flex-col items-center gap-6">
          <Magnetic
            as="a"
            href={`mailto:${profile.email}`}
            strength={16}
            className="inline-block rounded-md border border-amber-500 bg-amber-500/10 px-7 py-3.5 font-mono text-sm text-amber-400 transition-colors hover:bg-amber-500/20 sm:text-base"
          >
            {profile.email}
          </Magnetic>

          <p className="font-mono text-sm text-muted">{profile.phone}</p>

          <div className="flex flex-wrap justify-center gap-3">
            {LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-ink-600 px-4 py-1.5 font-mono text-xs text-muted transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <footer className="mt-16 text-center font-mono text-[11px] text-ink-600">
        © {new Date().getFullYear()} {profile.name} — built with React, Canvas
        &amp; GSAP
      </footer>
    </section>
  );
}
