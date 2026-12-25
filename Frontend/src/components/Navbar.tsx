"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, Radio, ShoppingBag } from "lucide-react";
import { NAV_LINKS } from "@/src/data/businessInfo";
import MobileMenu from "./MobileMenu";

interface NavbarProps {
  onOpenOrder: (item?: string | null) => void;
  onOpenTrack: () => void;
}

export default function Navbar({ onOpenOrder, onOpenTrack }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 44);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#0D0D0D]/90 backdrop-blur-xl border-b border-white/10 py-3 text-white shadow-xl shadow-black/25"
            : "bg-transparent py-5 text-[#0D0D0D]"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Mark */}
          <a href="#home" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D0D0D] font-display text-xl text-[#FFC72C] shadow-md transition-transform group-hover:scale-105 ring-1 ring-white/10">
              PC
            </div>
            <div className="leading-none">
              <span
                className={`block font-display text-2xl tracking-wider transition-colors ${
                  scrolled ? "text-white" : "text-[#0D0D0D]"
                }`}
              >
                PIZZA <span className="text-[#E51920]">CLUB</span>
              </span>
              <span
                className={`block text-[10px] font-extrabold tracking-[0.26em] uppercase transition-colors ${
                  scrolled ? "text-[#FFC72C]" : "text-[#0D0D0D]/65"
                }`}
              >
                AKORA KHATTAK
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation Pill / Links */}
          <nav
            className={`hidden lg:flex items-center gap-6 rounded-full px-6 py-2 transition-all ${
              scrolled
                ? "bg-white/5 border border-white/10"
                : "bg-[#0D0D0D]/[0.04] border border-[#0D0D0D]/10"
            }`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-xs font-extrabold uppercase tracking-wider transition-colors ${
                  scrolled
                    ? "text-white/85 hover:text-[#FFC72C]"
                    : "text-[#0D0D0D]/80 hover:text-[#E51920]"
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenTrack}
              className={`flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                scrolled
                  ? "text-[#FFC72C] hover:text-white"
                  : "text-[#E51920] hover:text-[#0D0D0D]"
              }`}
            >
              <Radio className="h-3.5 w-3.5" />
              Track Order
            </button>
          </nav>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href="#contact"
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider transition ${
                scrolled
                  ? "border-white/20 bg-white/5 text-white hover:border-[#FFC72C] hover:text-[#FFC72C]"
                  : "border-[#0D0D0D]/20 bg-white/70 text-[#0D0D0D] hover:border-[#0D0D0D]"
              }`}
            >
              <Phone className="h-3.5 w-3.5" />
              Contact
            </a>
            <button
              type="button"
              onClick={() => onOpenOrder(null)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition shadow-md cursor-pointer ${
                scrolled
                  ? "bg-[#E51920] text-white hover:bg-[#C9141C]"
                  : "bg-[#0D0D0D] text-[#FFF8EE] hover:bg-[#E51920]"
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#FFC72C]" />
              Order Now
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className={`inline-flex items-center justify-center rounded-xl border p-2.5 transition lg:hidden ${
              scrolled
                ? "border-white/15 bg-white/5 text-white"
                : "border-[#0D0D0D]/15 bg-[#0D0D0D]/5 text-[#0D0D0D]"
            }`}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenOrder={() => onOpenOrder(null)}
        onOpenTrack={onOpenTrack}
      />
    </>
  );
}
