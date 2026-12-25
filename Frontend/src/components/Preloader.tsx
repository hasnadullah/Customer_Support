"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface PreloaderProps {
  onComplete?: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { val: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          setDone(true);
          onComplete?.();
        },
      });

      tl.fromTo(
        brandRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }
      )
        .to(
          barRef.current,
          {
            scaleX: 1,
            duration: 1.15,
            ease: "power2.inOut",
          },
          0.1
        )
        .to(
          counter,
          {
            val: 100,
            duration: 1.15,
            ease: "power2.inOut",
            onUpdate: () => {
              if (pctRef.current) {
                pctRef.current.textContent = `${Math.round(counter.val)}%`;
              }
            },
          },
          0.1
        )
        .to(brandRef.current, {
          y: -18,
          opacity: 0,
          duration: 0.28,
          ease: "power2.in",
        })
        .to(
          rootRef.current,
          {
            yPercent: -100,
            duration: 0.62,
            ease: "power4.inOut",
          },
          "-=0.12"
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-label="Loading Pizza Club"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0D0D0D] text-[#FFF8EE]"
    >
      <div ref={brandRef} className="flex flex-col items-center">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.32em] text-[#FFC72C]">
          AKORA KHATTAK
        </span>

        <div className="mt-2 flex items-center gap-2.5">
          <span className="font-display text-4xl sm:text-5xl tracking-wider uppercase text-white">
            PIZZA <span className="text-[#E51920]">CLUB</span>
          </span>
        </div>

        {/* Minimal Precision Progress Line */}
        <div className="mt-6 h-[2px] w-48 sm:w-56 overflow-hidden rounded-full bg-white/12">
          <div
            ref={barRef}
            style={{ transform: "scaleX(0)" }}
            className="h-full w-full origin-left bg-[#FFC72C]"
          />
        </div>

        <span
          ref={pctRef}
          className="mt-2.5 font-mono text-[11px] font-semibold tracking-widest text-white/55"
        >
          0%
        </span>
      </div>
    </div>
  );
}
