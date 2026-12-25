"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Baby, Sparkles, Users } from "lucide-react";
import FoodImage from "./FoodImage";
import WaveDivider from "./WaveDivider";

gsap.registerPlugin(ScrollTrigger);

export default function BrandIntroduction() {
  const sectionRef = useRef<HTMLElement>(null);
  const pizzaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!pizzaRef.current || !sectionRef.current) return;
      gsap.fromTo(
        pizzaRef.current,
        { y: 40, rotation: -52 },
        {
          y: -30,
          rotation: -26,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.9,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#E51920] pt-10 sm:pt-16 pb-0 text-white"
    >
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pb-12 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8 lg:pb-20">
        {/* Left: Open Borderless Floating Cutout Stage (ZERO box, ZERO border, 45-deg tilt!) */}
        <div
          style={{ perspective: "1100px" }}
          className="relative lg:col-span-6 flex min-h-[300px] sm:min-h-[380px] items-center justify-center"
        >
          {/* Coffeelo-inspired decorative dot-matrix grid under the floating cutout */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 bottom-4 h-36 w-36 opacity-45"
            style={{
              backgroundImage:
                "radial-gradient(#FFC72C 2.5px, transparent 2.5px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* 45-degree Tilted Borderless Cutout Pizza (ZERO box, ZERO border, GSAP ScrollTrigger scrub!) */}
          <div
            ref={pizzaRef}
            style={{
              transform: "rotateX(30deg) rotateY(18deg)",
            }}
            className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[430px] lg:h-[430px] transition-transform duration-300 hover:scale-105 will-change-transform"
          >
            <FoodImage
              src="/images/cutouts/crown-pizza.png"
              alt="Pizza Club Signature Stuffed Crust Pizza"
              fallbackLabel="PIZZA CLUB"
              className="h-full w-full object-contain drop-shadow-[0_34px_38px_rgba(0,0,0,0.45)]"
            />
          </div>

          {/* Floating Borderless Editorial Accent Pills */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="absolute top-4 left-2 sm:left-8 z-30 rounded-full bg-[#FFC72C] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D] shadow-lg"
          >
            Dine-In &amp; Delivery
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="absolute bottom-4 right-2 sm:right-10 z-30 rounded-full bg-[#0D0D0D] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC72C] shadow-xl"
          >
            Ali Garh U-Turn • Akora Khattak
          </motion.div>
        </div>

        {/* Right: Synchronized Scroll-Revealed Editorial Copy & Dine-In Perks */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-black/20 border border-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#FFC72C]">
            <Sparkles className="h-3.5 w-3.5" />
            About Pizza Club
          </div>

          <h2 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.94] uppercase tracking-tight text-white">
            MORE THAN <span className="text-[#FFC72C]">JUST FOOD.</span>
          </h2>

          <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed max-w-xl">
            At Pizza Club, every craving deserves something delicious. From
            cheesy pizzas to crispy burgers and satisfying sides, we bring
            flavour and freshness together.
          </p>

          {/* Verified Dine-in Features */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              whileHover={{ y: -4 }}
              className="flex items-start gap-3.5 rounded-2xl bg-[#0D0D0D]/90 backdrop-blur-md p-4 text-white shadow-xl border border-white/10"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFC72C] text-[#0D0D0D]">
                <Users className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wide text-white">
                  Separate Family Hall
                </h3>
                <p className="mt-0.5 text-xs text-white/75">
                  Comfortable and private dine-in seating for families.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25 }}
              whileHover={{ y: -4 }}
              className="flex items-start gap-3.5 rounded-2xl bg-white p-4 text-[#0D0D0D] shadow-xl"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E51920] text-white">
                <Baby className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm uppercase tracking-wide text-[#0D0D0D]">
                  Kids Playing Area
                </h3>
                <p className="mt-0.5 text-xs text-[#525252]">
                  Dedicated play space so the whole family enjoys their visit.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Deep Coffeelo Wave into Warm Cream Signature Cravings Dial */}
      <WaveDivider fillColor="#FFF8EE" variant="swoop" />
    </section>
  );
}
