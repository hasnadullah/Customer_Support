"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MapPinned, Phone, Radio, X } from "lucide-react";
import { BUSINESS_INFO } from "@/src/data/businessInfo";

interface TrackOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TrackOrderModal({
  isOpen,
  onClose,
}: TrackOrderModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border border-white/15 bg-[#171717] p-6 sm:p-8 text-white shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close tracking modal"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-[#A3A3A3] transition hover:bg-[#E51920] hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full bg-[#E51920]/20 border border-[#E51920]/50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC72C]">
              <Radio className="h-3.5 w-3.5 animate-pulse text-[#E51920]" />
              Phase 2 Preview
            </div>

            <h3 className="mt-4 font-display text-3xl sm:text-4xl uppercase tracking-wide">
              LIVE ORDER <span className="text-[#FFC72C]">TRACKING</span>
            </h3>

            <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
              Live Order Tracking is launching soon! In Phase 2, you will be
              able to track your Pizza Club rider in real time across Akora
              Khattak.
            </p>

            <div className="mt-5 rounded-2xl border border-white/10 bg-[#0D0D0D] p-4 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFC72C]/15 text-[#FFC72C]">
                <MapPinned className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Already placed a phone order?
                </p>
                <p className="text-xs text-[#A3A3A3]">
                  Call our counter directly for a live status update.
                </p>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              {BUSINESS_INFO.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.tel}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:border-[#FFC72C] hover:bg-white/10"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-[#FFC72C]" />
                    {phone.display}
                  </span>
                  <span className="text-xs text-[#FFC72C]">Call Now</span>
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
