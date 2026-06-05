"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Instagram, Star, Calendar } from "lucide-react";

const artists = [
  {
    id: 1,
    name: "Alex Mercer",
    role: "Resident Artist",
    specialism: "Blackwork & Geometry",
    experience: "6 Years Experience",
    bio: "Alex specializes in solid blackwork, ornamental patterns, and complex geometric mandalas that follow the natural contours of the body.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    instagram: "https://instagram.com",
  },
  {
    id: 2,
    name: "Elena Vance",
    role: "Senior Artist",
    specialism: "Realism & Portraiture",
    experience: "9 Years Experience",
    bio: "Elena's passion lies in hyper-realistic animal portraits, classical sculpture representations, and smooth, high-contrast black and grey rendering.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    instagram: "https://instagram.com",
  },
  {
    id: 3,
    name: "Sophie Dubois",
    role: "Resident Artist",
    specialism: "Fine Line & Botanicals",
    experience: "4 Years Experience",
    bio: "Sophie crafts highly delicate botanical designs, minimal scripts, and astronomical layouts using single-needle micro-details.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop",
    instagram: "https://instagram.com",
  },
  {
    id: 4,
    name: "Marcus Cole",
    role: "Resident Artist",
    specialism: "American Traditional",
    experience: "11 Years Experience",
    bio: "Marcus brings classic, timeless tattoo artwork to life. Known for solid linework, bold saturated colors, and custom retro flash designs.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
    instagram: "https://instagram.com",
  },
];

export default function ArtistsSection() {
  return (
    <section id="artists" className="py-24 sm:py-32 bg-brand-dark border-t border-brand-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="font-sans text-xs tracking-[0.25em] uppercase text-brand-pink font-semibold">
            Meet the Residents
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-brand-white leading-tight uppercase">
            OUR PROFESSIONAL
            <span className="block font-serif italic font-light text-brand-pink lowercase tracking-widest mt-1">
              artist roster
            </span>
          </h2>
          <p className="font-sans text-sm text-brand-muted max-w-xl mx-auto leading-relaxed font-light">
            Renaissance hosts a curated selection of highly specialized resident artists. Meet our artists and choose the perfect fit for your concept.
          </p>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {artists.map((artist, idx) => (
            <motion.div
              key={artist.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="border border-brand-border bg-brand-card hover:border-brand-pink/60 transition-colors group flex flex-col h-full"
            >
              {/* Artist Portrait */}
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={artist.image}
                  alt={artist.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-brand-card/10 to-transparent opacity-90" />
                
                {/* Float experience label */}
                <div className="absolute top-4 left-4 bg-brand-dark/85 border border-brand-border px-3 py-1 flex items-center gap-1.5">
                  <Star className="w-3 h-3 text-brand-pink fill-brand-pink" />
                  <span className="font-sans text-[9px] uppercase tracking-widest text-brand-white font-medium">
                    {artist.experience}
                  </span>
                </div>
              </div>

              {/* Artist Details */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="font-sans text-[9px] uppercase tracking-widest text-brand-pink font-bold block">
                    {artist.specialism}
                  </span>
                  <h3 className="font-display text-2xl uppercase tracking-wider text-brand-white">
                    {artist.name}
                  </h3>
                  <p className="font-sans text-xs text-brand-muted leading-relaxed font-light">
                    {artist.bio}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-brand-border/40">
                  <a
                    href={artist.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 border border-brand-border hover:border-brand-pink hover:text-brand-pink text-brand-muted transition-all duration-300"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  
                  <a
                    href="#booking"
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-brand-pink hover:bg-brand-pink text-brand-pink hover:text-brand-dark font-display text-[9px] tracking-widest uppercase transition-all duration-300"
                  >
                    <Calendar className="w-3 h-3" />
                    Book Consult
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
