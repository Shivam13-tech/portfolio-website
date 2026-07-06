import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import SectionHeading from '../components/SectionHeading.jsx'
import { useRevealGroup } from '../hooks/useRevealGroup.js'
import { experience } from '../data.js'

export default function Experience() {
  const scopeRef = useRef(null)
  const pulseRef = useRef(null)
  useRevealGroup(scopeRef, '.job-card', { stagger: 0.08, y: 30, replay: true })

  useLayoutEffect(() => {
    if (!pulseRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(pulseRef.current, {
        scale: 1.9,
        opacity: 0,
        duration: 1.6,
        repeat: -1,
        ease: 'power1.out',
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <section id="experience" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div ref={scopeRef} className="mx-auto max-w-6xl">
        <SectionHeading title="Where the work happened" />

        <div className="relative">
          <div className="absolute left-[7px] top-2 bottom-2 hidden w-px bg-ink-600 sm:block" />

          <div className="space-y-14">
            {experience.map((job) => (
              <article key={job.id} className="job-card relative sm:pl-10">
                <span className="absolute left-0 top-1.5 hidden h-4 w-4 sm:block">
                  {job.status === 'current' && (
                    <span
                      ref={pulseRef}
                      className="absolute inset-0 rounded-full bg-amber-500/60"
                    />
                  )}
                  <span
                    className={`absolute inset-0 rounded-full border-2 ${
                      job.status === 'current'
                        ? 'border-amber-500 bg-amber-500/30'
                        : 'border-ink-600 bg-ink-900'
                    }`}
                  />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-display text-xl font-semibold text-paper sm:text-2xl">
                    {job.company}
                  </h3>
                  <span className="font-mono text-xs text-muted">{job.period}</span>
                </div>
                <p className="mt-1 font-mono text-sm text-cyan-300">
                  {job.role} · {job.location}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{job.summary}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {job.highlights.map((h) => (
                    <div key={h.title} className="rounded-md border border-ink-600 bg-ink-900/40 p-4 transition-colors hover:border-cyan-500/40">
                      <p className="text-sm font-semibold text-paper">{h.title}</p>
                      <p className="mt-1 font-mono text-[11px] text-amber-500">{h.detail}</p>
                      <p className="mt-2 text-[13px] leading-relaxed text-muted">{h.text}</p>
                    </div>
                  ))}
                </div>

                {job.award && (
                  <div className="mt-4 flex items-start gap-2 rounded-md border border-amber-500/25 bg-amber-500/5 p-3">
                    <span className="mt-0.5 font-mono text-amber-500">★</span>
                    <p className="text-[13px] leading-relaxed text-paper/90">{job.award}</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
