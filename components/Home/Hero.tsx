import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Server component: the hero text is in the first HTML paint. The entrance is a
// CSS transform only (.hero-rise in globals.css), so the text is never held at
// opacity 0 waiting for JavaScript, which is what pushed LCP past 8 s.
export default function Hero() {
  const videoSource = "/18705145-hd_1920_1080_30fps.mp4";

  return (
    <section
      className="relative w-full min-h-dvh flex flex-col justify-between bg-black-950 overflow-hidden text-fg"
      style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
    >
      {/* 1. Cinematic Fullscreen Background Video */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        {/* First frame of the video: paints immediately and sits
            behind the video until it has frames to show */}
        <Image
          src="/hero-frame.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={60}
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

        {/* Gradient overlay to blend the video into the black background */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black-950 via-black-950/70 to-transparent z-10 pointer-events-none" />
      </div>

      {/* 2. Main Editorial Content Area */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 flex-1 flex flex-col justify-end pb-16 pt-32">
        <div className="w-full">
          <div className="max-w-4xl space-y-6 md:space-y-4 text-left">
            <div className="hero-rise flex items-center gap-3" style={{ animationDelay: "0ms" }}>
              <span className="w-8 h-px bg-primary" />
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-primary font-bold">
                Real Estate Agents in Goa
              </span>
            </div>

            <h1
              className="hero-rise text-4xl sm:text-5xl md:text-6xl font-light text-fg leading-[1.05] tracking-tight font-serif"
              style={{ animationDelay: "80ms" }}
            >
              Your Property Dealer in Goa, <br className="hidden md:inline" />
              <span className="italic font-normal text-primary font-serif relative">
                With People Who Know the Market
              </span>
            </h1>

            <p
              className="hero-rise text-base sm:text-lg max-w-xl leading-relaxed font-sans text-white/80"
              style={{ animationDelay: "160ms" }}
            >
              Homes & Land Goa, Buying, Selling and Renting Support Across Goa
            </p>

            <div
              className="hero-rise text-base sm:text-lg max-w-3xl leading-relaxed font-sans text-white/80"
              style={{ animationDelay: "240ms" }}
            >
              <p>Homes & Land Goa, trusted real estate agents in Goa, helps you buy, sell, or rent residential and commercial property.
                We shortlist options that match your budget and location, arrange viewings, and support you through the paperwork.
                From flats, apartments, villas, builder floors, and plots to shops, offices, and showrooms, we help you move forward with clarity.</p>
            </div>

            <div
              className="hero-rise flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
              style={{ animationDelay: "320ms" }}
            >
              <Link
                href="/buy"
                className="w-full sm:w-auto px-9 py-4.5 bg-primary hover:bg-primary-hover text-on-primary font-sans text-[10px] uppercase tracking-[0.2em] font-bold rounded-none transition-all duration-500 shadow-md flex items-center justify-center gap-3 group border border-transparent"
              >
                <span>Explore Properties</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>

              <Link
                href="/contacts"
                className="w-full sm:w-auto px-9 py-4.5 bg-transparent hover:bg-primary/10 text-fg border-2 border-fg font-sans text-[10px] uppercase tracking-[0.2em] font-bold rounded-none transition-all duration-500 flex items-center justify-center"
              >
                Talk to Our Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
