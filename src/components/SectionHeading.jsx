import { useRef } from 'react'
import { useReveal } from '../hooks/useRevealGroup.js'

export default function SectionHeading({ title, description }) {
  const ref = useRef(null)
  useReveal(ref, { y: 30 })

  return (
    <div ref={ref} className="mb-10 sm:mb-14">
      <h2 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">{description}</p>
      )}
    </div>
  )
}
