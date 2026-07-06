import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'
import SectionHeading from '../components/SectionHeading.jsx'
import { useRevealGroup } from '../hooks/useRevealGroup.js'
import { projects } from '../data.js'

function ProjectCard({ project }) {
  const cardRef = useRef(null)

  useLayoutEffect(() => {
    const el = cardRef.current
    if (!el) return

    const rotateX = gsap.quickTo(el, 'rotateX', { duration: 0.5, ease: 'power3' })
    const rotateY = gsap.quickTo(el, 'rotateY', { duration: 0.5, ease: 'power3' })
    const glowX = gsap.quickTo(el, '--glow-x', { duration: 0.3, ease: 'power3' })
    const glowY = gsap.quickTo(el, '--glow-y', { duration: 0.3, ease: 'power3' })

    const onMove = (e) => {
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      rotateY((px - 0.5) * 14)
      rotateX((0.5 - py) * 14)
      glowX(px * 100)
      glowY(py * 100)
    }
    const onLeave = () => {
      rotateX(0)
      rotateY(0)
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div className="project-card group relative rounded-lg p-px">
      <div
        className="spin-border pointer-events-none absolute -inset-[60%] opacity-40 transition-opacity duration-300 group-hover:opacity-90"
        style={{
          background:
            'conic-gradient(from 0deg, rgba(245,166,35,0.85), rgba(79,193,206,0.6), transparent 35%, transparent 55%, rgba(245,166,35,0.85))',
        }}
      />
      <a
        ref={cardRef}
        href={project.link}
        target="_blank"
        rel="noreferrer"
        style={{
          transformStyle: 'preserve-3d',
          perspective: '800px',
          '--glow-x': '50%',
          '--glow-y': '50%',
          background:
            'radial-gradient(320px circle at var(--glow-x) var(--glow-y), rgba(245,166,35,0.10), transparent 70%), #0d1219',
        }}
        className="relative z-10 flex h-full flex-col rounded-[7px] p-6 shadow-xl shadow-black/40"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-paper">{project.name}</h3>
          <span className="font-mono text-amber-500 opacity-0 transition-opacity group-hover:opacity-100">→</span>
        </div>
        <p className="mt-1 font-mono text-xs text-cyan-300">{project.tagline}</p>
        <p className="mt-3 flex-1 text-[13px] leading-relaxed text-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <span key={s} className="rounded border border-ink-600 bg-ink-800 px-2 py-0.5 font-mono text-[10px] text-muted">
              {s}
            </span>
          ))}
        </div>
      </a>
    </div>
  )
}

export default function Projects() {
  const scopeRef = useRef(null)
  useRevealGroup(scopeRef, '.project-card', { stagger: 0.1, y: 40 })

  return (
    <section id="projects" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div ref={scopeRef} className="mx-auto max-w-6xl">
        <SectionHeading
          title="Things built end-to-end"
          description="Personal builds — architected, coded, and shipped solo. Hover a card."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
