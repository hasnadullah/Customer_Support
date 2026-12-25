"use client";

import { motion } from "framer-motion";
import { Phone, ShoppingBag } from "lucide-react";
import { BUSINESS_INFO } from "@/src/data/businessInfo";
import FoodImage from "./FoodImage";

interface FinalCTAProps {
  onOpenOrder: (item?: string | null) => void;
}

export default function FinalCTA({ onOpenOrder }: FinalCTAProps) {
  return (
    <section className="relative overflow-hidden bg-[#0D0D0D] py-24 sm:py-32 text-white">
      {/* Subtle radial glow & dot grid instead of a boxed background rectangle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 199, 44, 0.25) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full bg-[#E51920]/20 blur-[130px]"
      />

      {/* Decorative borderless floating cutouts flanking the CTA on desktop */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -12, 0], rotate: [-18, -12, -18] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden lg:block absolute -left-12 bottom-10 w-64 h-64 opacity-85"
      >
        <FoodImage
          src="/images/cutouts/zinger.png"
          alt=""
          className="h-full w-full object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.6)]"
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 12, 0], rotate: [16, 22, 16] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none hidden lg:block absolute -right-10 bottom-12 w-60 h-60 opacity-85"
      >
        <FoodImage
          src="/images/cutouts/cheese-fries.png"
          alt=""
          className="h-full w-full object-contain drop-shadow-[0_28px_36px_rgba(0,0,0,0.6)]"
        />
      </motion.div>

      <div className="relative z-30 mx-auto max-w-4xl px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="inline-block rounded-full bg-[#FFC72C] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[#0D0D0D]">
            Pizza Club Akora Khattak
          </span>

          <h2 className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.94] uppercase tracking-tight">
            READY FOR SOMETHING{" "}
            <span className="text-[#FFC72C]">DELICIOUS?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-[#A3A3A3]">
            Your next favourite bite is waiting at Pizza Club.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenOrder(null)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E51920] px-9 py-4 text-sm font-extrabold uppercase tracking-wider text-white shadow-xl shadow-[#E51920]/40 transition hover:bg-[#C9141C] cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              ORDER NOW
            </motion.button>

            <motion.a
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={BUSINESS_INFO.phones[0].tel}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-[#FFC72C] bg-[#FFC72C]/10 px-9 py-4 text-sm font-extrabold uppercase tracking-wider text-[#FFC72C] transition hover:bg-[#FFC72C] hover:text-[#0D0D0D]"
            >
              <Phone className="h-4 w-4" />
              CALL US
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
