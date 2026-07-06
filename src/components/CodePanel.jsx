import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap.js";

const METRICS = [
  {
    label: "Latency",
    min: 10,
    max: 18,
    format: (value) => `${Math.round(value)}ms`,
  },
  {
    label: "Uptime",
    min: 99.9,
    max: 100,
    format: (value) => `${value.toFixed(2)}%`,
  },
  {
    label: "Deploys",
    min: 22,
    max: 28,
    format: (value) => `${Math.round(value)}/7`,
  },
];

export default function CodePanel() {
  const wrapRef = useRef(null);
  const pulseRingRef = useRef(null);
  const orbitRefs = useRef([]);
  const chipRefs = useRef([]);
  const metricValueRefs = useRef([]);
  const metricBarRefs = useRef([]);
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px)").matches,
  );
  const [metrics, setMetrics] = useState(() =>
    METRICS.map((metric) => ({
      ...metric,
      value: metric.min + (metric.max - metric.min) * 0.5,
      displayValue: metric.format(metric.min + (metric.max - metric.min) * 0.5),
    })),
  );

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useLayoutEffect(() => {
    if (isMobile) return;
    const ctx = gsap.context(() => {
      gsap.from(wrapRef.current, {
        opacity: 0,
        y: 24,
        duration: 0.95,
        ease: "power3.out",
      });
      gsap.to(wrapRef.current, {
        y: "-=" + 6,
        rotation: -0.45,
        duration: 4.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(pulseRingRef.current, {
        scale: 1.08,
        rotation: 360,
        duration: 9.5,
        repeat: -1,
        ease: "none",
      });
      gsap.from(orbitRefs.current, {
        scale: 0.7,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
        ease: "back.out(1.7)",
      });
      gsap.to(orbitRefs.current, {
        y: "-=" + 10,
        x: "+=" + 6,
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.12,
      });
      gsap.to(chipRefs.current, {
        y: "-=" + 6,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.1,
      });
      gsap.to(".panel-glow", {
        opacity: 0.85,
        scale: 1.03,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".panel-scan", {
        x: "-4%",
        opacity: 0.16,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, wrapRef);
    return () => ctx.revert();
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;

    const interval = window.setInterval(() => {
      setMetrics((prev) =>
        prev.map((metric, index) => {
          const wave = Math.sin(Date.now() / 1400 + index) * 0.5 + 0.5;
          const nextValue = metric.min + (metric.max - metric.min) * wave;
          return {
            ...metric,
            value: nextValue,
            displayValue: metric.format(nextValue),
          };
        }),
      );
    }, 1800);

    return () => window.clearInterval(interval);
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;

    metricValueRefs.current.forEach((node) => {
      if (!node) return;
      gsap.fromTo(
        node,
        { opacity: 0.45, y: 6, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: "power2.out" },
      );
    });
  }, [metrics, isMobile]);

  useEffect(() => {
    if (isMobile) return;

    metrics.forEach((metric, index) => {
      const bar = metricBarRefs.current[index];
      if (!bar) return;
      const ratio = (metric.value - metric.min) / (metric.max - metric.min);
      const width = Math.max(12, Math.min(100, ratio * 100));
      gsap.to(bar, {
        width: `${width}%`,
        duration: 0.45,
        ease: "power2.out",
      });
    });
  }, [metrics, isMobile]);

  return (
    <div ref={wrapRef} className="relative mx-auto w-full max-w-lg">
      <div className="relative overflow-hidden rounded-[30px] border border-cyan-500/20 bg-ink-950/95 p-4 shadow-[0_25px_100px_rgba(2,8,23,0.75)] sm:bg-[radial-gradient(circle_at_top_left,rgba(79,193,206,0.22),transparent_35%),linear-gradient(135deg,rgba(7,14,24,0.98),rgba(4,10,20,0.96))] sm:p-5">
        <div className="panel-glow pointer-events-none absolute inset-0 hidden bg-[radial-gradient(circle_at_top_left,rgba(79,193,206,0.24),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(255,180,84,0.16),transparent_30%)] sm:block" />
        <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(120deg,rgba(255,255,255,0.06),transparent_35%,rgba(255,255,255,0.04)_65%,transparent)] sm:block" />
        <div className="panel-scan pointer-events-none absolute inset-0 hidden opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:28px_28px] sm:block" />
        <div className="pointer-events-none absolute left-6 top-6 hidden h-24 w-24 rounded-full border border-cyan-400/20 blur-3xl sm:block" />
        <div className="pointer-events-none absolute bottom-6 right-6 hidden h-24 w-24 rounded-full border border-amber-400/20 blur-3xl sm:block" />

        <div className="relative flex flex-col gap-4">
          <div className="flex items-center justify-between rounded-full border border-ink-600/70 bg-ink-900/70 px-3 py-2 text-[11px] font-mono uppercase tracking-[0.28em] text-muted">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              system core
            </span>
            <span className="text-amber-400">live</span>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative overflow-hidden rounded-[24px] border border-cyan-400/20 bg-ink-950/70 p-4">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,193,206,0.16),transparent_55%)]" />
              <div className="relative flex items-start justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-300">
                    signal map
                  </p>
                  <p className="mt-1 text-sm font-semibold text-paper">
                    Live telemetry
                  </p>
                </div>
                <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.24em] text-cyan-200">
                  sync 04
                </div>
              </div>

              <div className="relative mt-4 h-64 overflow-hidden rounded-[22px] border border-ink-700/70 bg-[linear-gradient(135deg,rgba(10,18,32,0.95),rgba(3,8,18,0.95))] sm:h-72 lg:h-[28rem]">
                <div className="absolute inset-0 opacity-45 [background-image:radial-gradient(rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:16px_16px]" />
                <svg
                  viewBox="0 0 320 220"
                  className="absolute inset-0 h-full w-full"
                >
                  <path
                    d="M30 148C70 118 110 128 145 108C178 90 214 74 250 84C280 92 295 108 300 126"
                    stroke="rgba(79,193,206,0.34)"
                    strokeWidth="1.6"
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d="M30 176C70 158 112 166 144 152C178 138 216 126 250 132C280 138 296 154 300 166"
                    stroke="rgba(255,180,84,0.28)"
                    strokeWidth="1.3"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>

                <div
                  ref={pulseRingRef}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="h-24 w-24 rounded-full border border-cyan-300/35" />
                  <div className="absolute h-16 w-16 rounded-full border border-cyan-400/30" />
                  <div className="absolute h-8 w-8 rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(79,193,206,0.8)]" />
                </div>

                <div
                  ref={(el) => (orbitRefs.current[0] = el)}
                  className="absolute left-[18%] top-[20%] h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_24px_rgba(79,193,206,0.7)]"
                />
                <div
                  ref={(el) => (orbitRefs.current[1] = el)}
                  className="absolute right-[18%] top-[22%] h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_24px_rgba(255,180,84,0.68)]"
                />
                <div
                  ref={(el) => (orbitRefs.current[2] = el)}
                  className="absolute bottom-[16%] left-[32%] h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_24px_rgba(52,211,153,0.64)]"
                />
                <div className="absolute inset-0 border border-white/5" />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="rounded-[24px] border border-ink-700/70 bg-ink-900/70 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-cyan-300">
                    mission stack
                  </p>
                  <span className="text-[10px] uppercase tracking-[0.24em] text-amber-400">
                    active
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["React", "Node", "AWS", "Stripe"].map((item, idx) => (
                    <div
                      key={item}
                      ref={(el) => (chipRefs.current[idx] = el)}
                      className="rounded-full border border-ink-700/60 bg-ink-950/70 px-3 py-2"
                    >
                      <p className="font-mono text-[11px] text-paper/90">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                {metrics
                  .filter((metric) => metric.label !== "Deploys")
                  .map((metric, index) => (
                    <div
                      key={metric.label}
                      className="min-h-[96px] rounded-[20px] border border-ink-700/70 bg-ink-900/70 px-3 py-3"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                        {metric.label}
                      </p>
                      <p
                        ref={(el) => (metricValueRefs.current[index] = el)}
                        className="mt-1 min-h-[1.6rem] font-display text-base font-semibold text-paper sm:text-lg"
                      >
                        {metric.displayValue}
                      </p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-800">
                        <div
                          ref={(el) => (metricBarRefs.current[index] = el)}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-cyan-300 to-amber-400"
                          style={{ width: "12%" }}
                        />
                      </div>
                    </div>
                  ))}
                {metrics
                  .filter((metric) => metric.label === "Deploys")
                  .map((metric, index) => (
                    <div
                      key={metric.label}
                      className="min-h-[96px] rounded-[20px] border border-ink-700/70 bg-ink-900/70 px-3 py-3"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
                        {metric.label}
                      </p>
                      <p
                        ref={(el) => (metricValueRefs.current[index + 2] = el)}
                        className="mt-1 min-h-[1.6rem] font-display text-base font-semibold text-paper sm:text-lg"
                      >
                        {metric.displayValue}
                      </p>
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-800">
                        <div
                          ref={(el) => (metricBarRefs.current[index + 2] = el)}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-cyan-300 to-amber-400"
                          style={{ width: "12%" }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
