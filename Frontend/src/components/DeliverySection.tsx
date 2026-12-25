"use client";

import { motion } from "framer-motion";
import { Bike, Clock, PhoneCall } from "lucide-react";
import { BUSINESS_INFO } from "@/src/data/businessInfo";
import WaveDivider from "./WaveDivider";

const DELIVERY_BLOCKS = [
  {
    number: "01",
    title: "Daily Availability",
    description: BUSINESS_INFO.hoursShort,
    sub: "Open 7 days a week",
    icon: Clock,
  },
  {
    number: "02",
    title: "Free Home Delivery",
    description: BUSINESS_INFO.deliveryPolicy,
    sub: "Hot food straight to your doorstep",
    icon: Bike,
  },
  {
    number: "03",
    title: "Easy Contact",
    description: "Call Pizza Club directly for inquiries.",
    sub: BUSINESS_INFO.phones[0].display,
    icon: PhoneCall,
  },
];

export default function DeliverySection() {
  return (
    <section className="relative bg-[#171717] pt-16 sm:pt-24 pb-0 text-white">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <span className="inline-block rounded-full bg-[#FFC72C]/15 border border-[#FFC72C]/35 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FFC72C]">
            Delivery Promise
          </span>
          <h2 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight">
            YOUR CRAVINGS,{" "}
            <span className="text-[#E51920]">DELIVERED.</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DELIVERY_BLOCKS.map((block, idx) => {
            const Icon = block.icon;
            return (
              <motion.div
                key={block.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-3xl border border-white/10 bg-[#0D0D0D] p-8 transition-colors duration-300 hover:border-[#FFC72C]/60"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl text-[#FFC72C]/35 group-hover:text-[#FFC72C] transition-colors">
                    {block.number}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E51920]/15 text-[#E51920] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#E51920] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                <h3 className="mt-6 font-display text-2xl sm:text-3xl uppercase tracking-wide text-white">
                  {block.title}
                </h3>
                <p className="mt-2 text-base font-semibold text-[#FFC72C]">
                  {block.description}
                </p>
                <p className="mt-1 text-sm text-[#A3A3A3]">{block.sub}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <WaveDivider fillColor="#FFF8EE" variant="coffeelo" />
    </section>
  );
}
