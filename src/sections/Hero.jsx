import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap.js";
import CodePanel from "../components/CodePanel.jsx";
import CircuitBackground from "../components/CircuitBackground.jsx";
import { profile } from "../data.js";

const TYPING_TEXT = "Shivam Pandey";

export default function Hero() {
  const rootRef = useRef(null);
  const nameRef = useRef(null);
  const nameTextRef = useRef(null);
  const [displayName, setDisplayName] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      const duration = isMobile ? 0.35 : 0.75;
      tl.set(rootRef.current, { autoAlpha: 1 })
        .from(nameRef.current, { y: 18, opacity: 0, duration })
        .from(
          ".hero-summary",
          { opacity: 0, y: 16, duration: isMobile ? 0.4 : 0.7 },
          "-=0.2",
        )
        .from(
          ".hero-panel",
          { opacity: 0, y: 28, scale: 0.97, duration: isMobile ? 0.4 : 0.8 },
          "-=0.25",
        );
    }, rootRef);
    return () => ctx.revert();
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile) {
      const pauseTime =
        !isDeleting && displayName.length === TYPING_TEXT.length
          ? 1200
          : isDeleting && displayName.length === 0
            ? 500
            : 0;

      const timeout = window.setTimeout(
        () => {
          if (!isDeleting) {
            const nextLength = displayName.length + 1;
            setDisplayName(TYPING_TEXT.slice(0, nextLength));
            if (nextLength === TYPING_TEXT.length) {
              window.setTimeout(() => setIsDeleting(true), 1200);
            }
          } else {
            const nextLength = displayName.length - 1;
            setDisplayName(TYPING_TEXT.slice(0, Math.max(0, nextLength)));
            if (nextLength === 0) {
              setIsDeleting(false);
            }
          }
        },
        pauseTime || (isDeleting ? 55 : 90),
      );

      return () => window.clearTimeout(timeout);
    }

    const mobileTimeout = window.setTimeout(
      () => {
        if (displayName.length < TYPING_TEXT.length && !isDeleting) {
          setDisplayName(TYPING_TEXT.slice(0, displayName.length + 1));
        } else if (displayName.length === TYPING_TEXT.length && !isDeleting) {
          setIsDeleting(true);
        } else if (isDeleting && displayName.length > 0) {
          setDisplayName(TYPING_TEXT.slice(0, displayName.length - 1));
        } else if (isDeleting && displayName.length === 0) {
          setIsDeleting(false);
        }
      },
      isDeleting ? 50 : 95,
    );

    return () => window.clearTimeout(mobileTimeout);
  }, [displayName, isDeleting, isMobile]);

  useEffect(() => {
    if (!nameTextRef.current) return;

    if (isMobile) {
      gsap.set(nameTextRef.current, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
      });
      return;
    }

    gsap.fromTo(
      nameTextRef.current,
      { opacity: 0.55, y: 10, filter: "blur(4px)", scale: 0.985 },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        scale: 1,
        duration: 0.24,
        ease: "power2.out",
      },
    );
  }, [displayName, isMobile]);

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden px-5 pt-28 pb-16 opacity-0 sm:min-h-screen sm:px-8"
    >
      <CircuitBackground containerRef={rootRef} enabled={!isMobile} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <h1
            ref={nameRef}
            className="font-display text-5xl font-semibold leading-[1.03] tracking-tight text-paper sm:text-6xl lg:text-7xl"
            aria-label={profile.name}
          >
            <span
              ref={nameTextRef}
              className="inline-block will-change-transform"
            >
              {displayName}
            </span>
            <span className="ml-1 inline-block h-[0.8em] w-[0.08em] translate-y-[0.08em] bg-amber-400 align-middle" />
          </h1>

          <p className="hero-summary mt-7 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
            {profile.summary}
          </p>
        </div>

        <div className="hero-panel">
          <CodePanel />
        </div>
      </div>
    </section>
  );
}
