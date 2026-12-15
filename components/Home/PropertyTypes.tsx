"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";
import {
  Building2,
  Home,
  Landmark,
  LandPlot,
  Store,
  HardHat,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";
import { SectionEyebrow } from "../ui/SectionEyebrow";

const types = [
  {
    icon: Building2,
    title: "Flats & Apartments",
    description: "From compact studios to sea-view penthouses.",
  },
  {
    icon: Home,
    title: "Villas & Independent Houses",
    description: "Gated villas, pool villas and standalone homes.",
  },
  {
    icon: Landmark,
    title: "Goan Portuguese Houses",
    description:
      "Heritage homes with character, for buyers who value tradition. We help you find and assess them.",
  },
  {
    icon: LandPlot,
    title: "Plots & Land",
    description:
      "Residential and commercial plots, with title and zoning checks.",
  },
  {
    icon: Store,
    title: "Shops, Offices & Showrooms",
    description: "Commercial space for sale or on rent.",
  },
  {
    icon: HardHat,
    title: "New Projects",
    description: "Upcoming and pre-launch residential developments.",
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function PropertyTypes() {
  const containerRef = useRef(null);
  const inView = useInView(containerRef, { once: true, margin: "-10%" });

  return (
    <section
      ref={containerRef}
      className="relative w-full py-16 sm:py-20 bg-black-950 border-t border-rosegold-700/20 overflow-hidden"
      style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
    >
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 text-center"
      >
        <motion.div variants={fadeUpVariants} className="flex justify-center mb-4">
          <SectionEyebrow className="text-primary">Property Types</SectionEyebrow>
        </motion.div>

        <motion.h2
          variants={fadeUpVariants}
          className="font-serif text-4xl sm:text-5xl font-light text-fg tracking-tight mb-16"
        >
          Homes, Land and{" "}
          <span className="italic text-rosegold-500">Commercial Space</span>{" "}
          Across Goa
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left mb-14">
          {types.map((type) => {
            const Icon = type.icon;
            return (
              <motion.div
                key={type.title}
                variants={fadeUpVariants}
                className="group p-8 border border-rosegold-700/30 bg-black-900 hover:border-primary/60 transition-colors duration-500 space-y-4"
              >
                <div className="w-12 h-12 flex items-center justify-center border border-rosegold-700/40 text-primary group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary transition-all duration-500">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="font-sans text-sm uppercase tracking-[0.15em] text-fg font-bold">
                  {type.title}
                </h3>
                <p className="font-sans text-sm text-fg-muted leading-relaxed">
                  {type.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div variants={fadeUpVariants}>
          <Link href="/buy">
            <button className="relative px-9 py-4.5 bg-transparent hover:bg-primary text-fg hover:text-on-primary border-2 border-primary font-sans text-[10px] uppercase tracking-[0.25em] font-bold transition-all duration-500 inline-flex items-center justify-center gap-3 rounded-none cursor-pointer group">
              <span>Browse by Property Type</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
