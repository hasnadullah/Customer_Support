"use client";

import { motion } from "framer-motion";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO, NAV_LINKS } from "@/src/data/businessInfo";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0D0D0D] text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 — Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E51920] font-display text-xl text-[#FFC72C]">
                PC
              </div>
              <div>
                <span className="block font-display text-2xl tracking-wider text-white">
                  PIZZA <span className="text-[#E51920]">CLUB</span>
                </span>
                <span className="block text-[10px] font-bold tracking-[0.25em] text-[#FFC72C] uppercase">
                  AKORA KHATTAK
                </span>
              </div>
            </div>
            <p className="mt-4 text-sm text-[#A3A3A3] leading-relaxed">
              Serving delicious food and satisfying cravings in Akora Khattak.
            </p>
            <a
              href={BUSINESS_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#FFC72C] hover:text-[#FFC72C]"
            >
              Official Facebook Page
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <h3 className="font-display text-xl uppercase tracking-wider text-[#FFC72C]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="relative inline-block text-[#A3A3A3] transition-colors hover:text-white after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-[#FFC72C] after:transition-all hover:after:w-full"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact Information */}
          <div>
            <h3 className="font-display text-xl uppercase tracking-wider text-[#FFC72C]">
              Contact Information
            </h3>
            <p className="mt-4 text-sm font-semibold text-white">
              {BUSINESS_INFO.fullName}
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm text-[#A3A3A3]">
              <MapPin className="h-4 w-4 shrink-0 text-[#E51920] mt-0.5" />
              <span>{BUSINESS_INFO.address}</span>
            </p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {BUSINESS_INFO.phones.map((phone) => (
                <li key={phone.display}>
                  <a
                    href={phone.tel}
                    className="inline-flex items-center gap-2 text-[#A3A3A3] transition-colors hover:text-[#FFC72C]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#E51920]" />
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Opening Hours */}
          <div>
            <h3 className="font-display text-xl uppercase tracking-wider text-[#FFC72C]">
              Opening Hours
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <p className="font-semibold text-white">Daily:</p>
                <p className="text-[#A3A3A3]">{BUSINESS_INFO.hoursShort}</p>
              </div>
              <div>
                <p className="font-semibold text-white">Free Home Delivery:</p>
                <p className="text-[#A3A3A3]">Up to 5 KM.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A3A3A3]">
          <p>
            © 2026 {BUSINESS_INFO.fullName}. All rights reserved.
          </p>
          <p>
            <span className="text-[#E51920]">●</span>{" "}
            <span className="text-[#FFC72C]">●</span> Designed with care for
            Pizza Club (Akora Khattak).
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
