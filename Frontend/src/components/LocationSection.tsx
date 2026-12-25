"use client";

import { motion } from "framer-motion";
import { Bike, Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/src/data/businessInfo";
import WaveDivider from "./WaveDivider";

export default function LocationSection() {
  return (
    <section
      id="contact"
      className="relative bg-[#FFF8EE] pt-16 sm:pt-24 pb-0 text-[#0D0D0D]"
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <span className="inline-block rounded-full bg-[#E51920]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#E51920]">
              Visit or Call Us
            </span>
            <h2 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight">
              FIND YOUR{" "}
              <span className="text-[#E51920]">PIZZA CLUB.</span>
            </h2>
          </div>

          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start md:self-auto rounded-full bg-[#0D0D0D] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#E51920]"
          >
            <MapPin className="h-4 w-4 text-[#FFC72C]" />
            Get Google Maps Directions
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Address & Hours Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-3xl border border-[#0D0D0D]/10 bg-white p-8 shadow-sm"
          >
            <h3 className="font-display text-3xl uppercase tracking-wide text-[#0D0D0D]">
              {BUSINESS_INFO.fullName}
            </h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E51920]/10 text-[#E51920]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#737373]">
                    Address
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#0D0D0D]">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFC72C]/25 text-[#0D0D0D]">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#737373]">
                    Delivery Hours
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#0D0D0D]">
                    {BUSINESS_INFO.hours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0D0D0D] text-[#FFC72C]">
                  <Bike className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#737373]">
                    Free Home Delivery
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#0D0D0D]">
                    Up to 5 KM
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Clickable Phone Numbers Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 rounded-3xl bg-[#0D0D0D] p-8 text-white shadow-xl flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFC72C]">
                Direct Order &amp; Inquiry Lines
              </span>
              <h3 className="mt-2 font-display text-3xl uppercase tracking-wide">
                CALL PIZZA CLUB
              </h3>
              <p className="mt-2 text-sm text-[#A3A3A3]">
                Tap any number below to call us directly.
              </p>

              <div className="mt-6 space-y-3">
                {BUSINESS_INFO.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.tel}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#171717] px-5 py-4 font-bold text-white transition hover:border-[#FFC72C] hover:bg-[#E51920]"
                  >
                    <span className="flex items-center gap-3">
                      <Phone className="h-4 w-4 text-[#FFC72C]" />
                      {phone.display}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-[#FFC72C]">
                      Call Now
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <WaveDivider fillColor="#0D0D0D" variant="arch" />
    </section>
  );
}
