import { useRef } from "react";
import SectionHeading from "../components/SectionHeading.jsx";
import { useRevealGroup } from "../hooks/useRevealGroup.js";
import { CATEGORY_ICONS, IconCap, IconCode } from "../components/Icons.jsx";
import { skills, education } from "../data.js";

const TITLES = {
  languages: "Languages",
  frontend: "Frontend",
  backend: "Backend",
  data_and_cloud: "Data & Cloud",
  tooling: "Tooling",
};

const TECH_ICONS = {
  JavaScript: "/assets/javascript.svg",
  TypeScript: "/assets/typescript.svg",
  Python: "/assets/python.svg",
  "React.js": "/assets/react.svg",
  "Redux Toolkit": "/assets/redux.svg",
  Angular: "/assets/angular.svg",
  "Next.js": "/assets/nextjs.svg",
  "Tailwind CSS": "/assets/tailwindcss.svg",
  HTML5: "/assets/html5.svg",
  CSS3: "/assets/css3.svg",
  "Node.js": "/assets/nodejs.svg",
  "Express.js": "/assets/expressjs.jpg",
  "REST APIs": "/assets/javascript.svg",
  "WebSocket / Socket.io": "/assets/websocket.jpg",
  "JWT Auth": "/assets/gear.jpg",
  MongoDB: "/assets/mongodb.svg",
  PostgreSQL: "/assets/postgresql.svg",
  AWS: "/assets/aws.png",
  Stripe: "/assets/stripe.svg",
  Git: "/assets/git.svg",
  GitHub: "/assets/github.png",
  Postman: "/assets/postman.svg",
};

export default function Skills() {
  const scopeRef = useRef(null);
  useRevealGroup(scopeRef, ".skill-panel", { stagger: 0.1, y: 36 });
  useRevealGroup(scopeRef, ".edu-card", { stagger: 0.1, y: 30 });

  return (
    <section
      id="skills"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32"
    >
      <div ref={scopeRef} className="mx-auto max-w-6xl">
        <SectionHeading
          title="The stack"
          description="What I reach for, and how often."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((group) => {
            const Icon = CATEGORY_ICONS[group.group];
            return (
              <div
                key={group.group}
                className="skill-panel group relative overflow-hidden rounded-[22px] border border-ink-600/80 bg-ink-900/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-ink-900/80 sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-ink-600 bg-ink-800 text-amber-400 transition-colors group-hover:border-amber-500/50 group-hover:text-amber-300">
                    {Icon && <Icon />}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-paper">
                    {TITLES[group.group]}
                  </h3>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {group.items.map((item) => {
                    const iconSrc =
                      TECH_ICONS[item] || "/assets/javascript.svg";
                    return (
                      <div
                        key={item}
                        className="group/tech relative overflow-hidden rounded-2xl border border-ink-600/70 bg-[linear-gradient(135deg,rgba(9,15,24,0.95),rgba(5,9,17,0.95))] p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-ink-800"
                      >
                        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(79,193,206,0.16),transparent_45%)]" />
                        <div className="relative flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink-700 bg-ink-950/80 p-1 text-cyan-300">
                            <img
                              src={iconSrc}
                              alt=""
                              className="h-full w-full object-contain"
                            />
                          </span>
                          <div className="min-w-0">
                            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted">
                              {group.group === "data_and_cloud"
                                ? "Cloud"
                                : "Core"}
                            </p>
                            <p className="truncate font-display text-sm font-semibold text-paper">
                              {item}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-14">
          <h3 className="font-display mb-6 text-xl font-semibold text-paper sm:text-2xl">
            Education
          </h3>
          <div className="grid gap-5 sm:grid-cols-2">
            {education.map((e) => (
              <div
                key={e.school}
                className="edu-card relative overflow-hidden rounded-[22px] border border-ink-600/80 bg-ink-900/50 p-6 pl-7"
              >
                <span className="absolute inset-y-0 left-0 w-1 bg-amber-500/70" />
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-ink-600 bg-ink-800 text-cyan-300">
                    <IconCap />
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-paper">
                      {e.degree}
                    </p>
                    <p className="mt-1 text-[13px] text-muted">{e.school}</p>
                    <p className="mt-1 font-mono text-xs text-amber-400">
                      {e.meta}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
