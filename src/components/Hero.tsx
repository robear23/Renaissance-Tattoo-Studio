"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Image with overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero image.jpg"
          alt="Renaissance Tattoo Studio Workspace"
          fill
          priority
          className="object-cover object-center opacity-65 scale-105 select-none"
        />
        {/* Sleek, deep dark gradients to make content pop */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/50 via-transparent to-brand-dark/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 text-center max-w-4xl px-4 sm:px-6 lg:px-8 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Subheading/Tagline */}
          <span className="font-sans text-xs sm:text-sm tracking-[0.3em] uppercase text-brand-pink font-semibold block">
            Specializing in Fine Line & Black and Grey Realism
          </span>

          {/* Main Title */}
          <h1 className="font-display text-6xl sm:text-8xl md:text-9xl text-brand-white leading-none tracking-tight">
            RENAISSANCE
            <span className="block font-serif text-3xl sm:text-4xl md:text-5xl font-light italic text-brand-pink tracking-widest mt-2 lowercase">
              Tattoo Studio
            </span>
          </h1>

          {/* Value statement / Philosophy snippet */}
          <p className="max-w-2xl mx-auto font-serif text-lg sm:text-xl md:text-2xl text-brand-muted font-light leading-relaxed">
            Fine art, permanently engraved. A custom tattoo studio based in Dundee, crafting bespoke, timeless body art.
          </p>

          {/* Call to Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#booking"
              className="inline-flex items-center gap-3 px-8 py-4 bg-brand-pink text-brand-dark font-display text-sm tracking-widest uppercase hover:bg-brand-white transition-colors duration-300 w-full sm:w-auto justify-center"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="#gallery"
              className="inline-flex items-center justify-center px-8 py-4 border border-brand-border hover:border-brand-pink text-brand-white hover:text-brand-pink font-display text-sm tracking-widest uppercase transition-all duration-300 w-full sm:w-auto"
            >
              Explore Gallery
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Scrolling Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.25em] uppercase text-brand-muted select-none">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-brand-pink" />
        </motion.div>
      </motion.div>
    </div>
  );
}
