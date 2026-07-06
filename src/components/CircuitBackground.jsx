import { useEffect, useRef } from "react";

const COLORS = {
  trace: "rgba(127, 214, 224, 0.10)",
  traceNear: "rgba(127, 214, 224, 0.32)",
  pulseAmber: "#FFB454",
  pulseCyan: "#4FC1CE",
};

function buildTraces(width, height, isMobile = false) {
  const cell = isMobile ? 112 : 96;
  const cols = Math.ceil(width / cell) + 1;
  const rows = Math.ceil(height / cell) + 1;
  const traceCount = isMobile
    ? 16
    : Math.min(38, Math.floor((cols * rows) / 3));
  const traces = [];

  for (let i = 0; i < traceCount; i++) {
    let x = Math.floor(Math.random() * cols) * cell;
    let y = Math.floor(Math.random() * rows) * cell;
    const points = [{ x, y }];
    const segments = 2 + Math.floor(Math.random() * 4);

    for (let s = 0; s < segments; s++) {
      const horizontal = Math.random() > 0.5;
      const dir = Math.random() > 0.5 ? 1 : -1;
      const steps = (1 + Math.floor(Math.random() * 3)) * cell;
      if (horizontal) x += dir * steps;
      else y += dir * steps;
      x = Math.max(0, Math.min(width, x));
      y = Math.max(0, Math.min(height, y));
      points.push({ x, y });
    }

    const length = points.reduce((acc, p, idx) => {
      if (idx === 0) return 0;
      const prev = points[idx - 1];
      return acc + Math.hypot(p.x - prev.x, p.y - prev.y);
    }, 0);

    traces.push({
      points,
      length,
      color: Math.random() > 0.5 ? COLORS.pulseAmber : COLORS.pulseCyan,
      pulses: [
        { t: Math.random(), speed: 0.00006 + Math.random() * 0.00007 },
        { t: Math.random(), speed: 0.00005 + Math.random() * 0.00006 },
      ],
    });
  }
  return traces;
}

function pointAtDistance(points, dist) {
  let remaining = dist;
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1];
    const b = points[i];
    const segLen = Math.hypot(b.x - a.x, b.y - a.y);
    if (remaining <= segLen) {
      const t = segLen === 0 ? 0 : remaining / segLen;
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
    remaining -= segLen;
  }
  return points[points.length - 1];
}

export default function CircuitBackground({ containerRef, enabled = true }) {
  const canvasRef = useRef(null);
  const tracesRef = useRef([]);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const isMobile =
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 768px)").matches;
    if (!canvas || !enabled || isMobile) return;
    const ctx = canvas.getContext("2d");
    const container = containerRef?.current;
    let width = container?.clientWidth || window.innerWidth;
    let height = container?.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      const bounds = container?.getBoundingClientRect() || {
        width: window.innerWidth,
        height: window.innerHeight,
        left: 0,
        top: 0,
      };
      width = bounds.width;
      height = bounds.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      tracesRef.current = buildTraces(width, height, isMobile);
    };
    resize();

    let resizeTimer;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 200);
    };
    window.addEventListener("resize", onResize);

    const onPointerMove = (event) => {
      const bounds = container?.getBoundingClientRect();
      if (!bounds) return;
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      mouseRef.current = {
        x,
        y,
        active: x >= 0 && y >= 0 && x <= width && y <= height,
      };
    };
    const onPointerLeave = () => {
      mouseRef.current.active = false;
    };

    container?.addEventListener("pointermove", onPointerMove);
    container?.addEventListener("pointerleave", onPointerLeave);

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);

      tracesRef.current.forEach((trace, traceIndex) => {
        ctx.beginPath();
        trace.points.forEach((p, i) => {
          const dist = mouseRef.current.active
            ? Math.hypot(p.x - mouseRef.current.x, p.y - mouseRef.current.y)
            : Infinity;
          const influence = mouseRef.current.active
            ? Math.max(0, 1 - dist / 170)
            : 0;
          const x =
            p.x +
            (mouseRef.current.active
              ? Math.sin(now * 0.001 + traceIndex * 0.8) * influence * 12
              : 0);
          const y =
            p.y +
            (mouseRef.current.active
              ? Math.cos(now * 0.001 + traceIndex * 0.45) * influence * 7
              : 0);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });

        const nearMouse =
          mouseRef.current.active &&
          trace.points.some(
            (p) =>
              Math.hypot(p.x - mouseRef.current.x, p.y - mouseRef.current.y) <
              170,
          );
        ctx.strokeStyle = nearMouse ? COLORS.traceNear : COLORS.trace;
        ctx.lineWidth = nearMouse ? 1.35 : 1;
        ctx.stroke();

        trace.points.forEach((p, i) => {
          if (i === 0 || i === trace.points.length - 1) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fillStyle = nearMouse ? COLORS.traceNear : COLORS.trace;
            ctx.fill();
          }
        });

        trace.pulses.forEach((pulse) => {
          pulse.t = (pulse.t + pulse.speed * 16) % 1;
          const dist = pulse.t * trace.length;
          const pos = pointAtDistance(trace.points, dist);
          const glow = ctx.createRadialGradient(
            pos.x,
            pos.y,
            0,
            pos.x,
            pos.y,
            8,
          );
          glow.addColorStop(0, trace.color);
          glow.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
          ctx.fill();

          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = trace.color;
          ctx.fill();
        });
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!reduceMotion) {
      rafRef.current = requestAnimationFrame(draw);
    } else {
      draw(0);
    }

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      container?.removeEventListener("pointermove", onPointerMove);
      container?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [containerRef, enabled]);

  if (
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 768px)").matches
  ) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 -z-10"
      aria-hidden="true"
    />
  );
}
