"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import {
  Bike,
  ChevronLeft,
  ChevronRight,
  Clock,
  Plus,
  Sparkles,
} from "lucide-react";
import {
  MenuCategory,
  SIGNATURE_CATEGORIES,
  SIGNATURE_ITEMS,
} from "@/src/data/featuredProducts";
import FoodImage from "./FoodImage";
import WaveDivider from "./WaveDivider";

interface FeaturedFoodProps {
  onOpenOrder: (itemName: string) => void;
}

export default function FeaturedFood({ onOpenOrder }: FeaturedFoodProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const railRef = useRef<HTMLDivElement>(null);
  const wheelLockRef = useRef(false);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return SIGNATURE_ITEMS;
    return SIGNATURE_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const safeIndex = activeIndex >= filteredItems.length ? 0 : activeIndex;
  const total = filteredItems.length;

  const activeItem = filteredItems[safeIndex];
  const prevItem = filteredItems[(safeIndex - 1 + total) % total];
  const nextItem = filteredItems[(safeIndex + 1) % total];

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const selectIndex = (idx: number) => {
    if (idx === safeIndex) return;
    setDirection(idx > safeIndex ? 1 : -1);
    setActiveIndex(idx);
  };

  // Auto-scroll active pill card into horizontal rail view without scrolling the page vertically
  useEffect(() => {
    const container = railRef.current;
    if (!container) return;
    const el = container.querySelector<HTMLElement>(
      `[data-rail-index="${safeIndex}"]`
    );
    if (!el) return;
    const targetLeft =
      el.offsetLeft - container.clientWidth / 2 + el.clientWidth / 2;
    container.scrollTo({ left: targetLeft, behavior: "smooth" });
  }, [safeIndex]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      goPrev();
    }
  };

  // Horizontal trackpad / shift+wheel support on the orbital stage
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 18) {
      if (wheelLockRef.current) return;
      wheelLockRef.current = true;
      if (e.deltaX > 0) goNext();
      else goPrev();
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 360);
    }
  };

  return (
    <section
      id="featured-food"
      className="relative z-10 overflow-hidden bg-[#FFF8EE] pt-10 sm:pt-16 pb-0 text-[#0D0D0D]"
    >
      {/* Subtle warm dot-grid texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(13, 13, 13, 0.1) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Kitchen Order Ticket Header (inspired by reference screenshot) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-xl rounded-t-2xl bg-white px-6 pt-5 pb-7 shadow-[0_18px_50px_rgba(0,0,0,0.08)] border border-black/5"
        >
          <div className="flex items-center justify-between border-b border-dashed border-black/20 pb-3 text-[11px] font-extrabold tracking-[0.2em] text-[#737373] uppercase">
            <span>MENU SHOWCASE • AKORA KHATTAK</span>
            <span className="inline-flex items-center gap-2 text-[#0D0D0D]">
              SIGNATURE
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E51920] text-[11px] font-black text-white">
                {total}
              </span>
            </span>
          </div>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl leading-[0.95] tracking-tight uppercase text-[#0D0D0D]">
            OUR SIGNATURE{" "}
            <span className="block text-[#E51920]">CRAVINGS DIAL.</span>
          </h2>

          <p className="mt-2.5 text-xs sm:text-sm font-medium tracking-wide text-[#525252]">
            Swipe, drag, or scroll horizontally • Every Pizza Club favourite
            crafted fresh
          </p>

          {/* Decorative serrated receipt bottom edge */}
          <div
            aria-hidden="true"
            className="absolute -bottom-2.5 left-0 right-0 h-3 w-full"
            style={{
              backgroundImage:
                "linear-gradient(135deg, #ffffff 50%, transparent 50%), linear-gradient(225deg, #ffffff 50%, transparent 50%)",
              backgroundPosition: "0 0, 0 0",
              backgroundSize: "16px 16px",
              backgroundRepeat: "repeat-x",
            }}
          />
        </motion.div>

        {/* Category Filter Pills (Responsive Horizontal Scroll) */}
        <div className="mt-8 flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
          {SIGNATURE_CATEGORIES.map((category) => {
            const isSelected = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setActiveIndex(0);
                }}
                className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#0D0D0D] text-[#FFC72C] shadow-lg scale-105"
                    : "bg-white text-[#0D0D0D] border border-black/10 hover:border-[#E51920] hover:text-[#E51920]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* GIANT CHEESE-YELLOW SUNRAY ORBITAL ARCH STAGE */}
      <div
        onWheel={handleWheel}
        className="relative mt-6 sm:mt-10 w-full overflow-hidden pt-8 sm:pt-12 pb-14"
      >
        {/* Giant Yellow Sunburst Dome Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-12 sm:top-14 -translate-x-1/2 w-[175vw] sm:w-[135vw] lg:w-[112vw] max-w-[1550px] aspect-square rounded-full bg-[#FFC72C] shadow-[inset_0_20px_60px_rgba(229,25,32,0.12)] overflow-hidden"
        >
          {/* Subtle rotating sunray conic stripes */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-20%] opacity-30"
            style={{
              backgroundImage:
                "repeating-conic-gradient(from 0deg, rgba(229, 25, 32, 0.22) 0deg 6deg, transparent 6deg 14deg)",
            }}
          />
          {/* Inner Warm Cream lower dome (matches reference screenshot's two-tone arch!) */}
          <div className="absolute left-1/2 top-[30%] sm:top-[32%] -translate-x-1/2 w-[66%] aspect-square rounded-full bg-[#FFF8EE] shadow-[0_-15px_40px_rgba(0,0,0,0.06)]" />
        </div>

        {/* 3-Dish Curved Orbital Carousel */}
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={handleDragEnd}
          className="relative z-20 mx-auto flex max-w-6xl items-center justify-center px-4 cursor-grab active:cursor-grabbing select-none"
        >
          {/* Left Peeking Dish (Previous) */}
          {total > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous item: ${prevItem.name}`}
              className="group absolute left-1 sm:left-6 md:left-10 lg:left-12 top-20 sm:top-24 z-10 w-32 h-32 sm:w-48 sm:h-48 md:w-56 md:h-56 -translate-x-1/3 sm:-translate-x-1/4 transition-transform duration-300 hover:scale-105 cursor-pointer focus:outline-none"
            >
              <motion.div
                key={`prev-${prevItem.id}`}
                initial={{ opacity: 0, scale: 0.7, rotate: -45 }}
                animate={{ opacity: 0.92, scale: 1, rotate: -24 }}
                transition={{ type: "spring", stiffness: 180, damping: 20 }}
                className="h-full w-full"
              >
                <FoodImage
                  src={prevItem.image}
                  alt={prevItem.name}
                  className="h-full w-full object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.32)]"
                />
              </motion.div>
            </button>
          )}

          {/* Center Hero Cutout Dish (Active) */}
          <div className="relative z-30 flex flex-col items-center">
            <div className="relative flex h-64 w-64 sm:h-80 sm:w-80 md:h-[360px] md:w-[360px] items-center justify-center">
              <AnimatePresence mode="popLayout" custom={direction}>
                <motion.div
                  key={activeItem.id}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    x: direction * 140,
                    y: 40,
                    scale: 0.68,
                    rotate: direction * 38,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    scale: 1,
                    rotate: 0,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction * -140,
                    y: 40,
                    scale: 0.68,
                    rotate: direction * -38,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 22,
                  }}
                  whileHover={{ scale: 1.05, rotate: -4 }}
                  className="h-full w-full flex items-center justify-center"
                >
                  <FoodImage
                    src={activeItem.image}
                    alt={activeItem.name}
                    fallbackLabel={activeItem.name}
                    className="h-full w-full object-contain drop-shadow-[0_34px_38px_rgba(0,0,0,0.38)]"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Pagination Dashes & Prev/Next Controls */}
            <div className="mt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous signature dish"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0D0D0D] text-white shadow-md transition hover:bg-[#E51920] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-1.5 px-2">
                {filteredItems.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectIndex(idx)}
                    aria-label={`Select ${item.name}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === safeIndex
                        ? "w-7 bg-[#0D0D0D]"
                        : "w-3 bg-[#0D0D0D]/25 hover:bg-[#0D0D0D]/50"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next signature dish"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0D0D0D] text-white shadow-md transition hover:bg-[#E51920] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Right Peeking Dish (Next) */}
          {total > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next item: ${nextItem.name}`}
              className="group absolute right-1 sm:right-6 md:right-10 lg:right-12 top-20 sm:top-24 z-10 w-32 h-32 sm:w-48 sm:h-48 md:w-56 md:h-56 translate-x-1/3 sm:translate-x-1/4 transition-transform duration-300 hover:scale-105 cursor-pointer focus:outline-none"
            >
              <motion.div
                key={`next-${nextItem.id}`}
                initial={{ opacity: 0, scale: 0.7, rotate: 45 }}
                animate={{ opacity: 0.92, scale: 1, rotate: 24 }}
                transition={{ type: "spring", stiffness: 180, damping: 20 }}
                className="h-full w-full"
              >
                <FoodImage
                  src={nextItem.image}
                  alt={nextItem.name}
                  className="h-full w-full object-contain drop-shadow-[0_22px_28px_rgba(0,0,0,0.32)]"
                />
              </motion.div>
            </button>
          )}
        </motion.div>

        {/* Frosted Editorial Order Card (Directly Inspired by Reference Bottom Card) */}
        <div className="relative z-30 mx-auto mt-6 max-w-xl px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28 }}
              className="rounded-[2rem] border border-black/10 bg-white/90 backdrop-blur-xl p-6 sm:p-7 shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#E51920]">
                    {activeItem.orderNumber} • {activeItem.tag}
                  </p>
                  <h3 className="mt-1.5 font-display text-3xl sm:text-4xl uppercase tracking-tight text-[#0D0D0D]">
                    {activeItem.name}
                  </h3>
                  <p className="text-sm font-bold text-[#525252]">
                    {activeItem.subtitle}
                  </p>
                </div>

                {/* Big Red Circular + Order Button with Inner Ring */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08, rotate: 90 }}
                  whileTap={{ scale: 0.94 }}
                  onClick={() => onOpenOrder(activeItem.name)}
                  aria-label={`Order ${activeItem.name}`}
                  className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-full bg-[#E51920] p-1.5 text-white shadow-xl shadow-[#E51920]/35 transition hover:bg-[#C9141C] cursor-pointer"
                >
                  <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-white/80">
                    <Plus className="h-6 w-6 stroke-[3]" />
                  </span>
                </motion.button>
              </div>

              <p className="mt-3 text-xs sm:text-sm text-[#525252] leading-relaxed">
                {activeItem.description}
              </p>

              {/* Pill Badges Row */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D0D0D] px-4 py-1.5 text-xs font-extrabold tracking-wide text-white">
                  {activeItem.price ? (
                    <>
                      <span className="text-[#FFC72C]">{activeItem.price}</span>
                      {activeItem.priceNote && (
                        <span className="text-white/75">
                          • {activeItem.priceNote}
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-3 w-3 text-[#FFC72C]" />
                      <span>{activeItem.priceNote || "House Special"}</span>
                    </>
                  )}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-black/[0.03] px-3.5 py-1.5 text-xs font-bold text-[#262626]">
                  <Clock className="h-3.5 w-3.5 text-[#E51920]" />
                  12 PM – 2 AM
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-black/[0.03] px-3.5 py-1.5 text-xs font-bold text-[#262626]">
                  <Bike className="h-3.5 w-3.5 text-[#E51920]" />
                  FREE 5 KM
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* HORIZONTAL SCROLL RAIL — Browse & Tap All Signature Items Across Any Device */}
        <div className="relative z-30 mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-3 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#525252]">
            <span>All Signature Items ({total})</span>
            <span>Scroll Horizontally →</span>
          </div>

          <div
            ref={railRef}
            className="flex items-stretch gap-4 overflow-x-auto pt-6 pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {filteredItems.map((item, idx) => {
              const isActive = idx === safeIndex;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  data-rail-index={idx}
                  whileHover={{ y: -5 }}
                  onClick={() => selectIndex(idx)}
                  className={`group relative shrink-0 snap-center w-52 sm:w-56 rounded-3xl p-4 pt-12 text-left transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#0D0D0D] text-white shadow-2xl ring-2 ring-[#E51920]"
                      : "bg-white/90 text-[#0D0D0D] border border-black/10 hover:bg-white shadow-md"
                  }`}
                >
                  {/* Pop-out borderless cutout floating above the top of the mini-card! */}
                  <div className="pointer-events-none absolute -top-7 right-3 h-20 w-20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <FoodImage
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.28)]"
                    />
                  </div>

                  <span
                    className={`text-[10px] font-extrabold uppercase tracking-widest ${
                      isActive ? "text-[#FFC72C]" : "text-[#E51920]"
                    }`}
                  >
                    {item.orderNumber}
                  </span>

                  <h4 className="mt-1 font-display text-xl leading-tight uppercase tracking-wide">
                    {item.name}
                  </h4>

                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={`text-xs font-extrabold ${
                        isActive ? "text-[#FFC72C]" : "text-[#525252]"
                      }`}
                    >
                      {item.price
                        ? `${item.price}${item.priceNote ? ` (${item.priceNote})` : ""}`
                        : item.priceNote}
                    </span>

                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenOrder(item.name);
                      }}
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition ${
                        isActive
                          ? "bg-[#E51920] text-white"
                          : "bg-[#FFC72C] text-[#0D0D0D] group-hover:bg-[#E51920] group-hover:text-white"
                      }`}
                    >
                      <Plus className="h-3.5 w-3.5 stroke-[3]" />
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sweeping Organic Wave into Pizza Club Red Special Deals */}
      <WaveDivider fillColor="#E51920" variant="coffeelo" />
    </section>
  );
}
