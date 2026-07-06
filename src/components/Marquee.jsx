import { useLayoutEffect, useRef } from 'react'
import { gsap } from '../lib/gsap.js'

export default function Marquee({ items, duration = 28, reverse = false }) {
  const trackRef = useRef(null)

  useLayoutEffect(() => {
    if (!trackRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(trackRef.current, {
        xPercent: reverse ? 0 : -50,
        x: reverse ? '-50%' : 0,
        repeat: -1,
        duration,
        ease: 'none',
      })
      if (reverse) {
        gsap.fromTo(trackRef.current, { xPercent: -50 }, { xPercent: 0, repeat: -1, duration, ease: 'none' })
      }
    })
    return () => ctx.revert()
  }, [duration, reverse])

  const doubled = [...items, ...items]

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div ref={trackRef} className="flex w-max gap-3 py-1">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="whitespace-nowrap rounded-full border border-ink-600 bg-ink-900/60 px-4 py-1.5 font-mono text-xs text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
