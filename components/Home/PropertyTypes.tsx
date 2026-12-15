"use client";

import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { SectionEyebrow } from "../ui/SectionEyebrow";

const types = [
  {
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    title: "Flats & Apartments",
    description: "From compact studios to sea-view penthouses.",
  },
  {
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    title: "Villas & Independent Houses",
    description: "Gated villas, pool villas and standalone homes.",
  },
  {
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
    title: "Goan Portuguese Houses",
    description:
      "Heritage homes with character, for buyers who value tradition. We help you find and assess them.",
  },
  {
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
    title: "Plots & Land",
    description:
      "Residential and commercial plots, with title and zoning checks.",
  },
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    title: "Shops, Offices & Showrooms",
    description: "Commercial space for sale or on rent.",
  },
  {
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80",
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
          {types.map((type, idx) => (
            <motion.div
              key={type.title}
              variants={fadeUpVariants}
              className="group relative aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] overflow-hidden bg-black-900"
            >
              <Image
                src={type.image}
                alt={`${type.title} in Goa`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1.4s] ease-[0.16,1,0.3,1] group-hover:scale-110"
              />

              {/* Bottom-weighted wash keeps the text readable on any photo; deepens on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black-950 via-black-950/60 to-black-950/5 group-hover:via-black-950/75 transition-colors duration-700 pointer-events-none" />

              {/* Inner frame that lights up rose gold on hover */}
              <div className="absolute inset-3 border border-white/15 group-hover:border-primary/50 transition-colors duration-700 pointer-events-none" />

              {/* Index tag */}
              <span className="absolute top-7 left-7 font-serif text-lg italic text-primary">
                {String(idx + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 p-7 md:p-8">
                <h3 className="font-serif text-2xl md:text-3xl font-light text-fg leading-tight transition-transform duration-700 group-hover:-translate-y-1">
                  {type.title}
                </h3>
                <span className="block h-px w-10 bg-primary my-4 transition-all duration-700 group-hover:w-20" />
                <p className="font-sans text-sm text-white/80 leading-relaxed max-w-xs">
                  {type.description}
                </p>
              </div>
            </motion.div>
          ))}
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
