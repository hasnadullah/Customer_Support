"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Phone, Radio, ShoppingBag, X } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/src/data/businessInfo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOrder: () => void;
  onOpenTrack: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
  onOpenOrder,
  onOpenTrack,
}: MobileMenuProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm lg:hidden"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed right-0 top-0 bottom-0 z-50 flex w-[82%] max-w-sm flex-col justify-between border-l border-white/10 bg-[#0D0D0D] p-6 text-white shadow-2xl lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="font-display text-2xl tracking-wider text-white">
                    PIZZA <span className="text-[#E51920]">CLUB</span>
                  </span>
                  <p className="text-[10px] font-bold tracking-[0.25em] text-[#FFC72C] uppercase">
                    AKORA KHATTAK
                  </p>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close navigation menu"
                  className="rounded-full bg-white/10 p-2 text-white transition hover:bg-[#E51920]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-2">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={onClose}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx }}
                    className="rounded-xl px-4 py-3 font-display text-2xl uppercase tracking-wide text-white/90 transition hover:bg-white/5 hover:text-[#FFC72C]"
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <div className="mt-6 space-y-3">
                <button
                  onClick={() => {
                    onClose();
                    onOpenTrack();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-[#FFC72C]"
                >
                  <Radio className="h-4 w-4 text-[#FFC72C]" />
                  Track Order
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onOpenOrder();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E51920] px-5 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-[#E51920]/30 transition hover:bg-[#C9141C]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Order Now
                </button>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 text-xs text-[#A3A3A3] space-y-2">
              <a
                href={BUSINESS_INFO.phones[0].tel}
                className="flex items-center gap-2 font-semibold text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#FFC72C]" />
                {BUSINESS_INFO.phones[0].display}
              </a>
              <p className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 text-[#E51920] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
