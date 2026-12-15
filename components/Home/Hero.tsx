"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight, ChevronDown, MessageSquare } from "lucide-react";

export default function Hero() {
  const videoSource = "/18705145-hd_1920_1080_30fps.mp4";

  // Framer Motion Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.15,
      },
    },
  };

  const fadeUpVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section
      className="relative w-full min-h-dvh flex flex-col justify-between bg-black-950 overflow-hidden text-fg"
      style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
    >
      {/* 1. Cinematic Fullscreen Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        {/* First frame of the video: paints immediately (LCP) and sits
            behind the video until it has frames to show */}
        <Image
          src="/hero-frame.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={70}
          className="object-cover"
        />
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-full object-cover"
        >
          <source src={videoSource} type="video/mp4" />
        </video>

        {/* Dynamic Gradient Overlays to seamlessly blend the video into the black background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black-950 via-black-950/70 to-transparent z-10 pointer-events-none" />
        {/* <div className="absolute inset-0 bg-radial-gradient(circle_at_bottom_left, rgba(206,156,129,0.08) 0%, transparent 60%) z-10 pointer-events-none" /> */}
      </div>

      {/* 3. Main Editorial Content Area */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 flex-1 flex flex-col justify-end pb-16 pt-32">
        <div className="w-full">

          {/* Left Column: Storytelling & Sharp Actions */}
          <motion.div
            className="max-w-4xl space-y-6 md:space-y-4 text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Elegant Subtitle with Rose Gold Accent */}
            <motion.div variants={fadeUpVariants} className="flex items-center gap-3">
              <span className="w-8 h-px bg-primary" />
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary font-bold">
                Real Estate Agents in Goa
              </span>
            </motion.div>

            {/* Architectural Sans-Serif / Serif Heading Combo */}
            <motion.h1
              variants={fadeUpVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-light text-fg leading-[1.05] tracking-tight font-serif"
            >
              Your Property Dealer in Goa, <br className="hidden md:inline" />
              <span className="italic font-normal text-primary font-serif relative">
                With People Who Know the Market
              </span>
            </motion.h1>

            {/* Paragraph Body text */}
            <motion.p
              variants={fadeUpVariants}
              className="text-base sm:text-lg max-w-xl leading-relaxed font-sans text-white/80"
            >
              Homes & Land Goa, Buying, Selling and Renting Support Across Goa
            </motion.p>

            <motion.div
              variants={fadeUpVariants}
              className="text-base sm:text-lg max-w-3xl leading-relaxed font-sans text-white/80"
            >

              <p>Homes & Land Goa, trusted real estate agents in Goa, helps you buy, sell, or rent residential and commercial property.
                We shortlist options that match your budget and location, arrange viewings, and support you through the paperwork.
                From flats, apartments, villas, builder floors, and plots to shops, offices, and showrooms, we help you move forward with clarity.</p>

            </motion.div>

            {/* Action Suite (Sharp, Non-Circular Elements) */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              {/* Primary Button: Solid rose gold */}
              <Link href="/buy" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto relative px-9 py-4.5 bg-primary hover:bg-primary-hover text-on-primary font-sans text-[10px] uppercase tracking-[0.2em] font-bold rounded-none transition-all duration-500 shadow-md flex items-center justify-center gap-3 group cursor-pointer border border-transparent">
                  <span className="relative z-10">Explore Properties</span>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </button>
              </Link>

              {/* Secondary Button: Transparent Outline */}
              <Link href="/contacts" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto relative px-9 py-4.5 bg-transparent hover:bg-primary/10 text-fg border-2 border-fg font-sans text-[10px] uppercase tracking-[0.2em] font-bold rounded-none transition-all duration-500 cursor-pointer">
                  Talk to Our Team
                </button>
              </Link>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
