"use client";

/*
  Identity headline with a pendulum.
  A "JB" tag hangs from the top of the screen and keeps swinging across the
  headline. Each time it passes the centre going right, the headline swaps to
  the next line (identityLines), entering in the direction of the swing.

  Physics, not keyframes: a real pendulum (θ'' = −k·sinθ − c·θ') with a gentle
  energy pump that holds the swing near AMP. So the tag can be grabbed at any
  instant, dragged, and thrown; on release it keeps the hand's velocity and
  settles back into its swing. Click (no drag) jumps to Contact.
  Reduced motion: no pendulum, the headline stays "Product Builder".
*/

import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { identityLines } from "@/content/site";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const AMP = 0.42; // rest swing amplitude, radians (~24°)
const DAMP = 0.06; // air friction
const PUMP = 1.6; // how firmly the swing returns to AMP
const MAX = 1.35; // furthest the tag may be pulled, radians
const SWAP = { type: "spring", bounce: 0, duration: 0.5 } as const;

export function SwingHeadline() {
  const reduce = useSafeReducedMotion();
  const [line, setLine] = useState(0);
  const [dir, setDir] = useState(1);
  const [l1, l2] = identityLines[line];
  const [d1, d2] = identityLines[0];

  return (
    <div className="relative">
      <h2
        id="identity-title"
        className="mt-6 grid font-display text-[48px] font-extrabold uppercase leading-[0.92] tracking-[-0.02em] [text-shadow:0_0_40px_rgba(255,255,255,.18)] md:text-[88px]"
      >
        <span className="sr-only">
          {d1} {d2}
        </span>
        {/* every line sits in the same grid cell, so swaps never move the layout */}
        <span aria-hidden className="invisible col-start-1 row-start-1">
          {d1}
          <br />
          {d2}
        </span>
        <AnimatePresence initial={false}>
          <motion.span
            key={line}
            aria-hidden
            className="col-start-1 row-start-1 whitespace-nowrap"
            initial={{ opacity: 0, x: -28 * dir, filter: "blur(10px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: 28 * dir, filter: "blur(10px)" }}
            transition={SWAP}
          >
            {l1}
            <br />
            {l2}
          </motion.span>
        </AnimatePresence>
      </h2>
      {!reduce && (
        <Pendulum
          onPass={(d) => {
            setDir(d);
            setLine((n) => (n + 1) % identityLines.length);
          }}
        />
      )}
    </div>
  );
}

function Pendulum({ onPass }: { onPass: (dir: number) => void }) {
  const pivotRef = useRef<HTMLDivElement>(null);
  const theta = useMotionValue(-AMP); // + = tag to the right
  const rotate = useTransform(theta, (t) => (-t * 180) / Math.PI);
  const passRef = useRef(onPass);
  passRef.current = onPass;

  const sim = useRef({ w: 0, drag: false, moved: false, hist: [] as { t: number; a: number }[] });
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = pivotRef.current;
    if (!el) return;
    let raf = 0;
    let last = 0;
    let visible = false;

    // a longer thread swings slower, as a real one does: ~3.5 s per swing at 540px
    const k = () => (3.86 * 440) / (el.offsetHeight || 440);

    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.033, (now - (last || now)) / 1000);
      last = now;
      const s = sim.current;
      if (s.drag) return;
      const kk = k();
      let th = theta.get();
      const prev = th;
      // a few substeps for a stable, smooth integration
      const n = 4;
      const h = dt / n;
      for (let i = 0; i < n; i++) {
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
      if (prev < 0 && th >= 0) passRef.current(1);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      last = 0;
      if (visible) raf = requestAnimationFrame(step);
    });
    io.observe(el.parentElement ?? el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [theta]);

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
    const prev = theta.get();
    theta.set(a);
    if (prev < 0 && a >= 0) passRef.current(1);
    const now = performance.now();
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
      aria-hidden={false}
      // pivot well above the headline (cropped by the section), thread hangs to its middle
      className="pointer-events-none absolute left-[42%] top-[-240px] h-[300px] w-0 md:top-[-440px] md:h-[540px]"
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
