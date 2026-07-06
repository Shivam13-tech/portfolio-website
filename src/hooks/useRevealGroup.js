import { useLayoutEffect } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap.js";

/**
 * Animates every element matching `selector` inside `scopeRef` with a
 * staggered rise-and-fade as it enters the viewport.
 */
export function useRevealGroup(scopeRef, selector, options = {}) {
  useLayoutEffect(() => {
    if (!scopeRef.current) return;

    let refreshTimer = null;
    let onResize = null;
    const ctx = gsap.context(() => {
      const els = gsap.utils.toArray(selector);
      if (!els.length) return;
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      const hiddenState = { opacity: 0, y: options.y ?? 36 };
      if (isMobile) {
        gsap.set(els, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(els, hiddenState);

      const refreshTriggers = () => ScrollTrigger.refresh();
      refreshTimer = window.setTimeout(refreshTriggers, 60);
      onResize = () => refreshTriggers();
      window.addEventListener("resize", onResize);

      if (options.replay) {
        // Re-plays every time an element crosses into/out of view in
        // either scroll direction, so it reads as a continuous scroll effect.
        els.forEach((el, i) => {
          gsap.fromTo(el, hiddenState, {
            opacity: 1,
            y: 0,
            duration: options.duration ?? 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              end: "bottom 12%",
              toggleActions: "play reverse play reverse",
            },
            delay: (i % 3) * (options.stagger ?? 0.1),
          });
        });
        return;
      }

      ScrollTrigger.batch(els, {
        start: "top 85%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: options.duration ?? 0.7,
            stagger: options.stagger ?? 0.1,
            ease: "power3.out",
          }),
      });
    }, scopeRef);
    return () => {
      if (refreshTimer) {
        window.clearTimeout(refreshTimer);
      }
      if (onResize) {
        window.removeEventListener("resize", onResize);
      }
      ctx.revert();
    };
  }, [
    scopeRef,
    selector,
    options.y,
    options.duration,
    options.stagger,
    options.replay,
  ]);
}

/** Animates a single element in on scroll. */
export function useReveal(ref, options = {}) {
  useLayoutEffect(() => {
    if (!ref.current) return;

    let refreshTimer = null;
    let onResize = null;
    const ctx = gsap.context(() => {
      if (window.matchMedia("(max-width: 768px)").matches) {
        gsap.set(ref.current, { opacity: 1, y: 0 });
        return;
      }

      const refreshTriggers = () => ScrollTrigger.refresh();
      refreshTimer = window.setTimeout(refreshTriggers, 80);
      onResize = () => refreshTriggers();
      window.addEventListener("resize", onResize);

      gsap.fromTo(
        ref.current,
        { opacity: 0, y: options.y ?? 28 },
        {
          opacity: 1,
          y: 0,
          duration: options.duration ?? 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            once: true,
          },
        },
      );
    });
    return () => {
      if (refreshTimer) {
        window.clearTimeout(refreshTimer);
      }
      if (onResize) {
        window.removeEventListener("resize", onResize);
      }
      ctx.revert();
    };
  }, [ref, options.y, options.duration]);
}
