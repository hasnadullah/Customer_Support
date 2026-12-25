"use client";

import { useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import { CalendarClock, CheckCircle2, Flame, ShoppingBag } from "lucide-react";
import { BUSINESS_INFO, getOfferValidityStatus } from "@/src/data/businessInfo";
import { PROMOTIONAL_DEALS } from "@/src/data/featuredProducts";
import FoodImage from "./FoodImage";
import WaveDivider from "./WaveDivider";

interface PromotionalSectionProps {
  onOpenOrder: (itemName: string) => void;
}

const emptySubscribe = () => () => {};
const SERVER_OFFER_TEXT =
  "Grand Opening Offer • Valid 15 Days (Dec 17 – Dec 31, 2026)";

export default function PromotionalSection({
  onOpenOrder,
}: PromotionalSectionProps) {
  const statusText = useSyncExternalStore(
    emptySubscribe,
    () => getOfferValidityStatus(new Date()).statusText,
    () => SERVER_OFFER_TEXT
  );

  return (
    <section
      id="offers"
      className="relative overflow-hidden bg-[#E51920] pt-12 sm:pt-20 pb-0 text-white"
    >
      {/* Decorative dot-matrix accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-10 bottom-28 h-40 w-40 opacity-35"
        style={{
          backgroundImage: "radial-gradient(#FFC72C 2px, transparent 2px)",
          backgroundSize: "18px 18px",
        }}
      />

      <div className="relative z-30 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Heading, Validity & Open Stage for 45-degree Travelling Cutout Pizza */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex items-center gap-2 rounded-full bg-[#FFC72C] px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0D0D0D] shadow-lg"
            >
              <CalendarClock className="h-3.5 w-3.5" />
              {statusText}
            </motion.div>

            <h2 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.94] uppercase tracking-tight">
              GOOD FOOD.{" "}
              <span className="text-[#FFC72C]">BETTER DEALS.</span>
            </h2>

            <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed">
              Make every craving worth it with Pizza Club&apos;s special
              combinations.
            </p>

            <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#FFC72C]">
              {BUSINESS_INFO.offerValidity.label}
            </p>
          </motion.div>

          {/* Right: Two Distinct Deal Cards with Pop-Out Borderless Food Cutouts! */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-10 pt-8 sm:pt-6">
            {PROMOTIONAL_DEALS.map((deal, idx) => {
              const isYellow = deal.accent === "yellow";
              return (
                <motion.div
                  key={deal.id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.14 }}
                  whileHover={{ y: -8 }}
                  className={`group relative flex flex-col justify-between rounded-[2.25rem] p-7 pt-14 shadow-2xl transition-all ${
                    isYellow
                      ? "bg-[#FFC72C] text-[#0D0D0D]"
                      : "bg-[#0D0D0D] text-white border border-white/15"
                  }`}
                >
                  {/* Borderless Cutout Food Popping Out of Top-Right Corner! */}
                  <motion.div
                    whileHover={{ rotate: -10, scale: 1.08 }}
                    className="pointer-events-none absolute -top-14 right-3 h-32 w-32 sm:h-36 sm:w-36 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  >
                    <FoodImage
                      src={deal.cutoutImage}
                      alt={deal.name}
                      className="h-full w-full object-contain drop-shadow-[0_20px_24px_rgba(0,0,0,0.42)]"
                    />
                  </motion.div>

                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                        isYellow
                          ? "bg-[#0D0D0D] text-[#FFC72C]"
                          : "bg-[#E51920] text-white"
                      }`}
                    >
                      <Flame className="h-3 w-3" />
                      {deal.tag}
                    </span>

                    <h3 className="mt-5 font-display text-4xl uppercase tracking-wide">
                      {deal.name}
                    </h3>

                    <div className="mt-2 font-display text-5xl">
                      <span className={isYellow ? "text-[#E51920]" : "text-[#FFC72C]"}>
                        {deal.price}
                      </span>
                    </div>

                    <ul className="mt-6 space-y-3 border-t pt-5 border-current/15">
                      {deal.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm font-semibold"
                        >
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              isYellow ? "text-[#E51920]" : "text-[#FFC72C]"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenOrder(`${deal.name} (${deal.price})`)}
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider transition cursor-pointer ${
                      isYellow
                        ? "bg-[#0D0D0D] text-white hover:bg-[#E51920]"
                        : "bg-[#E51920] text-white hover:bg-[#C9141C]"
                    }`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Order Now
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <WaveDivider fillColor="#171717" variant="swoop" />
    </section>
  );
}
