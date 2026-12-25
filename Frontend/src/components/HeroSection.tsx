"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, UtensilsCrossed } from "lucide-react";
import FoodImage from "./FoodImage";
import WaveDivider from "./WaveDivider";

gsap.registerPlugin(ScrollTrigger);

const HeroThreeCanvas = dynamic(() => import("./HeroThreeCanvas"), {
  ssr: false,
});

interface HeroSectionProps {
  onOpenOrder: (item?: string | null) => void;
  isLoaded?: boolean;
}

const RIBBON_ITEMS = [
  "FREE HOME DELIVERY UP TO 5 KM",
  "OPEN DAILY 12:00 PM – 2:00 AM",
  "FRESH OVEN BAKED",
  "PIZZA CLUB AKORA KHATTAK",
  "ALI GARH U-TURN",
  "CALL 0331-3005858",
];

export default function HeroSection({
  onOpenOrder,
  isLoaded = true,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const ribbonWrapRef = useRef<HTMLDivElement>(null);
  const ribbonTrackRef = useRef<HTMLDivElement>(null);
  const foodClusterRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightBadgeRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  // GSAP Entrance Sequence triggered smoothly once Preloader finishes
  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        pillRef.current,
        { y: -18, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5 }
      )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: "power4.out",
          },
          "-=0.25"
        )
        .fromTo(
          ribbonWrapRef.current,
          { opacity: 0, scaleX: 0.92 },
          { opacity: 1, scaleX: 1, duration: 0.6, ease: "power2.out" },
          "-=0.45"
        )
        .fromTo(
          ".hero-cutout-item",
          { y: 55, opacity: 0, scale: 0.78 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.78,
            stagger: 0.1,
            ease: "back.out(1.45)",
          },
          "-=0.42"
        )
        .fromTo(
          ".hero-garnish",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            stagger: 0.07,
            ease: "back.out(2)",
          },
          "-=0.45"
        )
        .fromTo(
          [leftCardRef.current, rightBadgeRef.current, bottomBarRef.current],
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 },
          "-=0.4"
        );

      // Continuous gentle floating on garnishes
      gsap.to(".hero-garnish", {
        y: "random(-10, 10)",
        rotation: "random(-14, 14)",
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.18,
      });

      // Continuous GSAP Infinite Marquee on the Diagonal Behind-Food Delivery Ribbon
      if (ribbonTrackRef.current) {
        const marqueeTween = gsap.to(ribbonTrackRef.current, {
          xPercent: -50,
          duration: 26,
          repeat: -1,
          ease: "none",
        });

        // Subtle GSAP ScrollTrigger scrub parallax on the food cluster & ribbon velocity
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = 1 + Math.min(2.5, Math.abs(self.getVelocity()) / 600);
            gsap.to(marqueeTween, { timeScale: boost, duration: 0.25 });
          },
        });
      }

      // ScrollTrigger subtle upward parallax on the hero food cluster
      gsap.to(foodClusterRef.current, {
        y: -36,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [isLoaded]);

  // Subtle desktop mouse parallax on food cluster
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current || !foodClusterRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(foodClusterRef.current, {
      x: nx * 18,
      duration: 0.6,
      ease: "power2.out",
    });
    gsap.to([leftCardRef.current, rightBadgeRef.current], {
      x: -nx * 12,
      y: -ny * 10,
      duration: 0.7,
      ease: "power2.out",
    });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#FFF8EE] pt-24 sm:pt-28 text-[#0D0D0D]"
    >
      {/* Subtle Top-Right Decorative Sunburst Petal Flourish (Cafe Haus editorial touch) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 120"
        className="pointer-events-none absolute -top-6 -right-6 h-28 w-28 sm:h-36 sm:w-36 text-[#E51920]/20"
      >
        <g fill="currentColor">
          <ellipse cx="60" cy="20" rx="8" ry="22" transform="rotate(15 60 60)" />
          <ellipse cx="60" cy="20" rx="8" ry="22" transform="rotate(55 60 60)" />
          <ellipse cx="60" cy="20" rx="8" ry="22" transform="rotate(95 60 60)" />
          <ellipse cx="60" cy="20" rx="8" ry="22" transform="rotate(135 60 60)" />
          <ellipse cx="60" cy="20" rx="8" ry="22" transform="rotate(175 60 60)" />
          <ellipse cx="60" cy="20" rx="8" ry="22" transform="rotate(215 60 60)" />
        </g>
      </svg>

      {/* Three.js / React Three Fiber Ambient 3D Floating Spice Motes */}
      <HeroThreeCanvas />

      {/* TOP CENTER HEADER: Pill Badge + Stacked Two-Line Display Title */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-col items-center px-4 text-center">
        <div
          ref={pillRef}
          className="inline-flex items-center gap-2 rounded-full bg-[#0D0D0D] px-4 py-1.5 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFF8EE] shadow-md"
        >
          <span className="text-[#FFC72C]">✴</span>
          FRESH OVEN BAKED • OPEN DAILY 12 PM – 2 AM
        </div>

        <h1 className="mt-4 sm:mt-5 font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.4rem] leading-[0.9] tracking-tight uppercase">
          <span className="block overflow-hidden pb-1">
            <span ref={line1Ref} className="block text-[#0D0D0D]">
              PIZZA &amp; BURGERS.
            </span>
          </span>
          <span className="block overflow-hidden pb-1">
            <span ref={line2Ref} className="block text-[#F5B301]">
              MADE DELICIOUS.
            </span>
          </span>
        </h1>
      </div>

      {/* CENTER STAGE: Diagonal Delivery Strip Running BEHIND the Overlapping Cutout Food Trio! */}
      <div className="relative my-2 sm:my-4 flex w-full flex-1 items-center justify-center py-4 sm:py-6">
        {/* DIAGONAL DELIVERY MARQUEE PATTI (z-10 — sits BEHIND the z-20 food!) */}
        <div
          ref={ribbonWrapRef}
          aria-label="Delivery information ticker"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[122vw] -translate-x-1/2 -translate-y-1/2 -rotate-[4.5deg] bg-[#FFC72C] py-2.5 sm:py-3.5 shadow-[0_12px_30px_rgba(13,13,13,0.08)] border-y border-[#0D0D0D]/10 select-none overflow-hidden"
        >
          <div
            ref={ribbonTrackRef}
            className="flex w-max items-center whitespace-nowrap will-change-transform"
          >
            {[0, 1].map((half) => (
              <div key={half} className="flex items-center">
                {RIBBON_ITEMS.map((text, idx) => (
                  <span
                    key={`${half}-${idx}`}
                    className="inline-flex items-center gap-5 px-3 font-display text-lg sm:text-2xl md:text-[1.7rem] tracking-wider text-[#0D0D0D] uppercase"
                  >
                    <span>{text}</span>
                    <span className="text-[#E51920] text-base sm:text-xl">✴</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* LEFT TILTED EDITORIAL STAMP BOX (Cafe Haus "YOUR DAILY GOOD MOOD" card) */}
        <div
          ref={leftCardRef}
          className="hidden md:block absolute left-6 lg:left-14 xl:left-24 bottom-6 z-25 -rotate-[4deg] rounded-2xl border border-[#0D0D0D]/40 bg-[#FFF8EE]/95 backdrop-blur-sm px-5 py-4 shadow-sm"
        >
          <p className="font-display text-xl lg:text-2xl leading-[0.95] tracking-wide text-[#0D0D0D] uppercase">
            YOUR DAILY
            <span className="block text-[#E51920]">CRAVING SPOT</span>
          </p>
          <p className="mt-1.5 text-[11px] font-semibold text-[#404040]">
            Ali Garh U-Turn • Akora Khattak.
          </p>
        </div>

        {/* CENTER OVERLAPPING HERO CUTOUT FOOD TRIO (z-20 — IN FRONT OF DIAGONAL RIBBON!) */}
        <div
          ref={foodClusterRef}
          className="relative z-20 mx-auto flex h-[270px] w-[320px] sm:h-[340px] sm:w-[460px] md:h-[380px] md:w-[540px] items-center justify-center"
        >
          {/* Warm dynamic sauce/cheese splash arc behind cutouts */}
          <svg
            aria-hidden="true"
            viewBox="0 0 500 320"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
          >
            <path
              d="M55,215 C95,285 225,305 335,255 C415,218 455,135 425,75 C405,135 355,195 265,225 C175,255 105,235 55,215 Z"
              fill="#E51920"
              fillOpacity="0.16"
            />
          </svg>

          {/* 1. Back-Right Tall Ice-Chilled Cola Cutout */}
          <div className="hero-cutout-item absolute right-4 sm:right-10 -top-3 sm:-top-5 z-10 h-48 w-36 sm:h-64 sm:w-44 md:h-72 md:w-48 rotate-[8deg] transition-transform duration-300 hover:scale-105">
            <FoodImage
              src="/images/cutouts/cold-drink.png"
              alt="Refreshing Cold Drink"
              className="h-full w-full object-contain drop-shadow-[0_24px_28px_rgba(0,0,0,0.25)]"
            />
          </div>

          {/* 2. Main Center-Left Tilted Signature Pizza Cutout */}
          <div className="hero-cutout-item relative -left-7 sm:-left-11 z-20 h-56 w-56 sm:h-72 sm:w-72 md:h-80 md:w-80 -rotate-[11deg] transition-transform duration-300 hover:scale-105">
            <FoodImage
              src="/images/cutouts/fajita-top.png"
              alt="Signature Chicken Fajita Pizza"
              fallbackLabel="PIZZA CLUB"
              className="h-full w-full object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.32)]"
            />
          </div>

          {/* 3. Front-Right Overlapping Crispy Zinger Burger Cutout */}
          <div className="hero-cutout-item absolute right-1 sm:right-4 bottom-0 sm:bottom-1 z-30 h-40 w-40 sm:h-52 sm:w-52 md:h-56 md:w-56 -rotate-[4deg] transition-transform duration-300 hover:scale-105">
            <FoodImage
              src="/images/cutouts/zinger.png"
              alt="Crispy Zinger Burger"
              className="h-full w-full object-contain drop-shadow-[0_26px_30px_rgba(0,0,0,0.34)]"
            />
          </div>

          {/* Floating Real Cutout Garnishes (like Cafe Haus floating roasted beans!) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ingredients/jalapeno.png"
            alt=""
            aria-hidden="true"
            className="hero-garnish pointer-events-none absolute -left-2 top-8 z-30 h-11 w-11 sm:h-13 sm:w-13 object-contain drop-shadow-md"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ingredients/basil.png"
            alt=""
            aria-hidden="true"
            className="hero-garnish pointer-events-none absolute right-2 top-8 z-30 h-12 w-12 sm:h-14 sm:w-14 object-contain drop-shadow-md"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ingredients/olive.png"
            alt=""
            aria-hidden="true"
            className="hero-garnish pointer-events-none absolute left-10 -bottom-1 z-30 h-9 w-9 sm:h-11 sm:w-11 object-contain drop-shadow-md"
          />
        </div>

        {/* RIGHT CIRCULAR DARK STAMP BADGE (Cafe Haus "GOOD THINGS BAKED DAILY" circle) */}
        <div
          ref={rightBadgeRef}
          className="hidden md:flex absolute right-6 lg:right-14 xl:right-24 bottom-4 z-25 h-28 w-28 lg:h-32 lg:w-32 rotate-[8deg] flex-col items-center justify-center rounded-full bg-[#0D0D0D] p-3 text-center text-[#FFF8EE] shadow-xl"
        >
          <span className="text-sm text-[#FFC72C]">✴</span>
          <p className="mt-1 font-display text-sm lg:text-base leading-[1.04] tracking-wider uppercase">
            FREE
            <span className="block text-[#FFC72C]">DELIVERY</span>
            UP TO 5 KM
          </p>
        </div>
      </div>

      {/* BOTTOM SPLIT BAR: Left Editorial Description + Right Cafe-Haus Pill CTAs */}
      <div
        ref={bottomBarRef}
        className="relative z-30 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 px-4 pb-8 sm:px-6 md:flex-row lg:px-8 lg:pb-10"
      >
        <p className="max-w-md text-center text-xs sm:text-sm md:text-left font-medium text-[#2A2A2A] leading-relaxed">
          Hot, fresh and delicious food made for every craving. Experience your
          favourite pizza, burgers and more at Pizza Club Akora Khattak.
        </p>

        {/* Signature Cafe-Haus Dual Pill Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          {/* Yellow Pill + White Icon Compartment */}
          <a
            href="#featured-food"
            className="group inline-flex items-center gap-3 rounded-full border-[1.5px] border-[#0D0D0D] bg-[#FFC72C] py-1.5 pl-6 pr-1.5 shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <span className="font-display text-sm sm:text-base tracking-wider text-[#0D0D0D] uppercase">
              EXPLORE FOOD
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0D0D0D]/20 bg-white text-[#0D0D0D] transition-transform group-hover:rotate-12">
              <UtensilsCrossed className="h-4 w-4" />
            </span>
          </a>

          {/* Dark/Red Pill + Arrow End-Cap */}
          <button
            type="button"
            onClick={() => onOpenOrder(null)}
            className="group inline-flex items-center gap-3 rounded-full bg-[#0D0D0D] py-1.5 pl-6 pr-1.5 text-[#FFF8EE] shadow-lg transition-all hover:-translate-y-0.5 hover:bg-[#E51920] cursor-pointer"
          >
            <span className="font-display text-sm sm:text-base tracking-wider uppercase">
              ORDER NOW
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12 text-[#FFC72C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>

      {/* Smooth Organic Wave Transition into Red Brand Introduction */}
      <WaveDivider fillColor="#E51920" variant="coffeelo" />
    </section>
  );
}
