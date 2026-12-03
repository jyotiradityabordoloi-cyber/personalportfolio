"use client";

/*
  Identity headline with a pendulum.
  A "JB" tag hangs from the top of the screen and keeps swinging across the
  headline. The thread is the edge of the change: on each left-to-right pass,
  the next line (identityLines) is revealed behind the thread while the old
  words stay ahead of it, along the thread's exact slant. Once the thread has
  cleared the headline, the new line becomes the current one.

  Physics, not keyframes: a real pendulum (θ'' = −k·sinθ − c·θ') with a gentle
  energy pump that holds the swing near AMP. The tag can be grabbed at any
  instant, dragged and thrown; the reveal follows the thread either way
  (drag back and the old words come back). Click (no drag) jumps to Contact.
  Reduced motion: no pendulum, the headline stays "Product Builder".
*/

import { motion, useMotionValue, useTransform } from "framer-motion";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { identityLines } from "@/content/site";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const AMP = 0.6; // rest swing amplitude, radians (~34°): wide enough to clear the headline both ways
const DAMP = 0.06; // air friction
const PUMP = 1.6; // how firmly the swing returns to AMP
const MAX = 1.35; // furthest the tag may be pulled, radians

// clip shapes (px). The outer edges reach past the box so the glow isn't cut.
const SHOW_ALL = "polygon(-80px -80px, calc(100% + 80px) -80px, calc(100% + 80px) calc(100% + 80px), -80px calc(100% + 80px))";
const HIDE = "polygon(-80px -80px, -80px -80px, -80px calc(100% + 80px), -80px calc(100% + 80px))";

export function SwingHeadline() {
  const reduce = useSafeReducedMotion();
  const n = identityLines.length;
  const [cur, setCur] = useState(0);
  const next = (cur + 1) % n;

  const wrapRef = useRef<HTMLDivElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const curRef = useRef<HTMLSpanElement>(null);
  const nextRef = useRef<HTMLSpanElement>(null);
  const pivotRef = useRef<HTMLDivElement>(null);
  const wipe = useRef({ active: false, committing: false });
  const [pivotX, setPivotX] = useState<number | null>(null);

  // the pivot hangs over the middle of the headline, so the swing clears both sides
  useEffect(() => {
    const h2 = h2Ref.current;
    if (!h2) return;
    const place = () => setPivotX(h2.offsetLeft + h2.offsetWidth / 2);
    place();
    const ro = new ResizeObserver(place);
    ro.observe(h2);
    return () => ro.disconnect();
  }, []);

  // after a line is committed, the old "next" text now sits in the current span: reset the masks
  useLayoutEffect(() => {
    if (curRef.current) curRef.current.style.clipPath = SHOW_ALL;
    if (nextRef.current) nextRef.current.style.clipPath = HIDE;
    wipe.current.committing = false;
  }, [cur]);

  const onFrame = useCallback(
    (th: number, w: number) => {
      const h2 = h2Ref.current;
      const pv = pivotRef.current;
      const a = curRef.current;
      const b = nextRef.current;
      const s = wipe.current;
      if (!h2 || !pv || !a || !b || s.committing) return;

      // where the thread crosses the top and bottom of the headline (headline px)
      const t = Math.tan(th);
      const top = h2.offsetTop;
      const bottom = top + h2.offsetHeight;
      const xt = pv.offsetLeft + (top - pv.offsetTop) * t - h2.offsetLeft;
      const xb = pv.offsetLeft + (bottom - pv.offsetTop) * t - h2.offsetLeft;
      const W = h2.offsetWidth;

      if (!s.active) {
        // a pass starts when the thread moves right from fully left of the words
        if (w > 0 && Math.max(xt, xb) < 0) s.active = true;
        return;
      }
      if (Math.min(xt, xb) > W) {
        // cleared the headline: the new line is now the line
        s.active = false;
        s.committing = true;
        b.style.clipPath = SHOW_ALL;
        a.style.clipPath = HIDE;
        setCur((c) => (c + 1) % n);
        return;
      }
      if (w < 0 && Math.max(xt, xb) < 0) {
        // dragged back past the start: the old words return in full
        s.active = false;
        a.style.clipPath = SHOW_ALL;
        b.style.clipPath = HIDE;
        return;
      }
      b.style.clipPath = `polygon(-80px -80px, ${xt}px -80px, ${xt}px 0px, ${xb}px 100%, ${xb}px calc(100% + 80px), -80px calc(100% + 80px))`;
      a.style.clipPath = `polygon(${xt}px -80px, calc(100% + 80px) -80px, calc(100% + 80px) calc(100% + 80px), ${xb}px calc(100% + 80px), ${xb}px 100%, ${xt}px 0px)`;
    },
    [n],
  );

  const [c1, c2] = identityLines[cur];
  const [n1, n2] = identityLines[next];
  const [d1, d2] = identityLines[0];
  const lineCls = "col-start-1 row-start-1 whitespace-nowrap";

  return (
    <div ref={wrapRef} className="relative">
      <h2
        ref={h2Ref}
        id="identity-title"
        className="mt-6 grid w-fit font-display text-[48px] font-extrabold uppercase leading-[0.92] tracking-[-0.02em] [text-shadow:0_0_40px_rgba(255,255,255,.18)] md:text-[88px]"
      >
        <span className="sr-only">
          {d1} {d2}
        </span>
        {/* every line sits invisibly in the same cell, so the box fits the widest and never moves */}
        {identityLines.map(([x, y]) => (
          <span key={x + y} aria-hidden className={`invisible ${lineCls}`}>
            {x}
            <br />
            {y}
          </span>
        ))}
        <span ref={curRef} aria-hidden className={lineCls} style={{ clipPath: SHOW_ALL }}>
          {c1}
          <br />
          {c2}
        </span>
        {!reduce && (
          <span ref={nextRef} aria-hidden className={lineCls} style={{ clipPath: HIDE }}>
            {n1}
            <br />
            {n2}
          </span>
        )}
      </h2>
      {!reduce && <Pendulum pivotRef={pivotRef} left={pivotX} onFrame={onFrame} />}
    </div>
  );
}

function Pendulum({
  pivotRef,
  left,
  onFrame,
}: {
  pivotRef: RefObject<HTMLDivElement | null>;
  left: number | null;
  onFrame: (theta: number, omega: number) => void;
}) {
  const theta = useMotionValue(-AMP); // + = tag to the right
  const rotate = useTransform(theta, (t) => (-t * 180) / Math.PI);
  const frameRef = useRef(onFrame);
  frameRef.current = onFrame;

  const sim = useRef({ w: 0, drag: false, moved: false, hist: [] as { t: number; a: number }[] });
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = pivotRef.current;
    if (!el) return;
    let raf = 0;
    let last = 0;

    // a longer thread swings slower, as a real one does: ~3.7 s per swing at 540px
    const k = () => (3.86 * 440) / (el.offsetHeight || 440);

    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.033, (now - (last || now)) / 1000);
      last = now;
      const s = sim.current;
      if (s.drag) return;
      const kk = k();
      let th = theta.get();
      const sub = 4;
      const h = dt / sub;
      for (let i = 0; i < sub; i++) {
        const E = 0.5 * s.w * s.w + kk * (1 - Math.cos(th));
        const E0 = kk * (1 - Math.cos(AMP));
        let acc = -kk * Math.sin(th) - DAMP * s.w;
        acc += Math.max(-4, Math.min(4, PUMP * (E0 - E) * s.w));
        s.w += acc * h;
        th += s.w * h;
        // a soft stop at the edge: never loops over the top
        if (Math.abs(th) > MAX) {
          th = Math.sign(th) * MAX;
          s.w = -s.w * 0.35;
        }
      }
      theta.set(th);
      frameRef.current(th, s.w);
    };

    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (e.isIntersecting) raf = requestAnimationFrame(step);
    });
    io.observe(el.parentElement ?? el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [theta, pivotRef]);

  // grab, drag, throw
  const angleAt = (e: React.PointerEvent) => {
    const r = pivotRef.current!.getBoundingClientRect();
    const a = Math.atan2(e.clientX - (r.left + r.width / 2), e.clientY - r.top);
    return Math.max(-MAX, Math.min(MAX, a));
  };
  const down = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const s = sim.current;
    s.drag = true;
    s.moved = false;
    s.w = 0;
    s.hist = [{ t: performance.now(), a: theta.get() }];
    setHeld(true);
  };
  const move = (e: React.PointerEvent) => {
    const s = sim.current;
    if (!s.drag) return;
    const a = angleAt(e);
    if (Math.abs(a - theta.get()) > 0.02) s.moved = true;
    const now = performance.now();
    const prev = s.hist[s.hist.length - 1];
    const w = prev && now > prev.t ? ((a - prev.a) * 1000) / (now - prev.t) : 0;
    theta.set(a);
    frameRef.current(a, w);
    s.hist.push({ t: now, a });
    while (s.hist.length > 2 && now - s.hist[0].t > 90) s.hist.shift();
  };
  const up = () => {
    const s = sim.current;
    if (!s.drag) return;
    s.drag = false;
    setHeld(false);
    // hand the release velocity straight to the swing
    const h = s.hist;
    if (h.length >= 2) {
      const dt = (h[h.length - 1].t - h[0].t) / 1000;
      if (dt > 0) s.w = Math.max(-3, Math.min(3, (h[h.length - 1].a - h[0].a) / dt));
    }
  };

  return (
    <div
      ref={pivotRef}
      // pivot well above the headline (cropped by the section), thread hangs to its middle
      className="pointer-events-none absolute top-[-240px] h-[300px] w-0 md:top-[-440px] md:h-[540px]"
      style={{ left: left ?? "42%" }}
    >
      <motion.div className="absolute left-0 top-0 h-full w-0 origin-top" style={{ rotate }}>
        {/* thread */}
        <div className="absolute left-[-0.5px] top-0 h-full w-px bg-gradient-to-b from-white/10 via-white/40 to-white/70" />
        {/* the tag */}
        <motion.button
          type="button"
          aria-label="Drag the tag, or press it to get in touch"
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onClick={() => {
            if (sim.current.moved) return;
            document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
          }}
          animate={{ scale: held ? 0.94 : 1 }}
          transition={{ type: "spring", bounce: 0, duration: 0.25 }}
          className="pointer-events-auto absolute left-1/2 top-full flex size-14 -translate-x-1/2 -translate-y-1 cursor-grab touch-none select-none flex-col items-center justify-center rounded-[14px] border border-white/25 bg-[#111]/90 shadow-[0_12px_30px_rgba(0,0,0,.7),0_0_24px_rgba(255,255,255,.08)] backdrop-blur-md active:cursor-grabbing md:size-[72px] md:rounded-[18px]"
        >
          {/* the little eyelet the thread ties to */}
          <span className="absolute -top-1.5 left-1/2 size-2.5 -translate-x-1/2 rounded-full border border-white/50 bg-black" />
          <span className="font-display text-[17px] font-extrabold tracking-[-0.02em] text-white md:text-[22px]">JB</span>
          <span className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.18em] text-white/50 md:text-[8px]">say hi</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
