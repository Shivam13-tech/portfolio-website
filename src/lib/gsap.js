import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Respect prefers-reduced-motion globally
if (typeof window !== 'undefined') {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    gsap.globalTimeline.timeScale(20)
  }
}

export { gsap, ScrollTrigger }
