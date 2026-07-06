import { useRef } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import { useRevealGroup, useReveal } from "../hooks/useRevealGroup.js";

const POINTS = [
  {
    index: "01",
    label: "scale",
    text: "Systems in production carrying ₹200+ Cr in annual transaction volume and 25,000+ monthly active users — built to hold up under real load, not just demo well.",
  },
  {
    index: "02",
    label: "range",
    text: "Comfortable across the MERN and MEAN stacks, moving between React and Angular codebases depending on what the team and problem call for.",
  },
  {
    index: "03",
    label: "ownership",
    text: "Has run the full lifecycle solo as a freelancer and inside enterprise teams — requirements, architecture, build, deployment, and the awkward parts in between.",
  },
];

export default function About() {
  const scopeRef = useRef(null);
  const leadRef = useRef(null);
  useRevealGroup(scopeRef, ".about-card", { stagger: 0.12, y: 44 });
  useReveal(leadRef, { y: 24 });

  return (
    <section
      id="about"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div ref={scopeRef} className="mx-auto max-w-6xl">
        <SectionHeading title="Four years, three very different environments" />

        <p
          ref={leadRef}
          className="mb-14 max-w-3xl text-lg leading-relaxed text-paper/85 sm:text-2xl sm:leading-relaxed"
        >
          Enterprise fintech, remote SaaS product teams, and freelance
          consulting. Each taught me something different about building
          software, but they all reinforced the same principles: take ownership,
          think in systems, communicate clearly, and build solutions that remain
          reliable, maintainable, and valuable long after deployment.
        </p>

        <div className="relative">
          <svg
            className="pointer-events-none absolute inset-x-0 top-[44%] z-10 hidden h-16 w-full lg:block"
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M120 60C260 60 360 60 500 60C640 60 740 60 880 60"
              stroke="rgba(79,193,206,0.5)"
              strokeWidth="1.8"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="120" cy="60" r="3.2" fill="#4FC1CE" />
            <circle cx="500" cy="60" r="3.2" fill="#FFB454" />
            <circle cx="880" cy="60" r="3.2" fill="#4FC1CE" />
          </svg>
          <div className="grid gap-8 lg:grid-cols-3">
            {POINTS.map((p, index) => (
              <div
                key={p.label}
                className={`about-card group relative z-20 overflow-hidden rounded-[24px] border border-ink-600/80 bg-ink-900/70 p-7 shadow-[0_24px_80px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.005] sm:p-8 ${index === 0 ? "lg:translate-y-3" : index === 1 ? "lg:translate-y-8" : "lg:translate-y-1"}`}
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,193,206,0.16),transparent_40%),linear-gradient(135deg,rgba(255,255,255,0.06),transparent_40%,rgba(255,255,255,0.02))]" />
                <div className="pointer-events-none absolute inset-px rounded-[23px] border border-white/5" />
                <div className="pointer-events-none absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/25 bg-ink-950/80 text-sm font-semibold text-cyan-300">
                  {p.index}
                </div>
                <div className="pointer-events-none absolute left-[4.5rem] top-9 h-px w-[calc(100%-6rem)] bg-gradient-to-r from-cyan-400/40 via-cyan-400/10 to-transparent" />

                <div className="relative pt-14">
                  <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-400">
                    {p.label}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-paper/90">
                    {p.text}
                  </p>
                </div>

                <span className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-amber-500 to-cyan-400 transition-all duration-500 group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
