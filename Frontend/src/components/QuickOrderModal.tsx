"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone, Sparkles, X, Clock, MapPin } from "lucide-react";
import { BUSINESS_INFO } from "@/src/data/businessInfo";

interface QuickOrderModalProps {
  isOpen: boolean;
  selectedItem: string | null;
  onClose: () => void;
}

export default function QuickOrderModal({
  isOpen,
  selectedItem,
  onClose,
}: QuickOrderModalProps) {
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
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-[#A3A3A3] transition hover:bg-[#E51920] hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFC72C]/15 border border-[#FFC72C]/40 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#FFC72C]">
              <Sparkles className="h-3.5 w-3.5" />
              Online Ordering & Live Tracking launching soon!
            </div>

            <h3 className="mt-4 font-display text-3xl sm:text-4xl uppercase tracking-wide text-white">
              {selectedItem ? (
                <>
                  ORDER <span className="text-[#FFC72C]">{selectedItem}</span>
                </>
              ) : (
                <>
                  QUICK <span className="text-[#E51920]">ORDER</span>
                </>
              )}
            </h3>

            <p className="mt-2 text-sm text-[#A3A3A3] leading-relaxed">
              Our online checkout is arriving in Phase 2. Call Pizza Club Akora
              Khattak directly right now to place your order for fast, hot
              delivery!
            </p>

            <div className="mt-5 space-y-2.5">
              {BUSINESS_INFO.phones.map((phone, idx) => (
                <a
                  key={phone.display}
                  href={phone.tel}
                  className={`flex items-center justify-between rounded-2xl px-5 py-3.5 font-semibold transition-all ${
                    idx === 0
                      ? "bg-[#E51920] text-white hover:bg-[#C9141C] shadow-lg shadow-[#E51920]/25"
                      : "bg-white/5 text-white border border-white/10 hover:border-[#FFC72C]/60 hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#FFC72C]" />
                    <span>Call to Order: {phone.display}</span>
                  </span>
                  <span className="text-xs uppercase tracking-wider opacity-80">
                    Tap to Call
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-2 rounded-2xl bg-[#0D0D0D] p-4 text-xs text-[#A3A3A3] border border-white/5">
              <div className="flex items-center gap-2 text-white font-medium">
                <Clock className="h-4 w-4 text-[#FFC72C] shrink-0" />
                <span>{BUSINESS_INFO.hours} • {BUSINESS_INFO.deliveryPolicy}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#E51920] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
