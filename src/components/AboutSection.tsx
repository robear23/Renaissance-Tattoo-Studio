"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Award } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-32 bg-brand-dark relative overflow-hidden border-t border-brand-border">
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f24_1px,transparent_1px),linear-gradient(to_bottom,#1f1f24_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Showcase (Images Grid) - Left Column */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="col-span-8 relative aspect-[4/5] overflow-hidden border border-brand-border"
            >
              {/* Premium stock placeholder representing a high-end tattoo sleeve */}
              <Image
                src="https://images.unsplash.com/photo-1597852075234-fd721ac361d3?q=80&w=800&auto=format&fit=crop"
                alt="Intricate Custom Black and Grey Tattoo Sleeve"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
            
            <div className="col-span-4 flex flex-col justify-between gap-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative aspect-square overflow-hidden border border-brand-border"
              >
                <Image
                  src="https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?q=80&w=500&auto=format&fit=crop"
                  alt="Detailed Blackwork Rose Tattoo Close-up"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative aspect-[3/4] overflow-hidden border border-brand-border bg-brand-card flex flex-col justify-end p-4"
              >
                <Award className="w-8 h-8 text-brand-pink mb-3" />
                <h4 className="font-display text-xl uppercase tracking-widest text-brand-white">Black & Grey</h4>
                <p className="font-sans text-[10px] text-brand-muted tracking-wide mt-1 uppercase">Our Signature Style</p>
              </motion.div>
            </div>
          </div>

          {/* Narrative & Story - Right Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="font-sans text-xs tracking-[0.2em] uppercase text-brand-pink font-semibold">
                Established Custom Studio
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-brand-white leading-tight">
                THE PHILOSOPHY OF
                <span className="block font-serif italic font-light text-brand-pink lowercase tracking-widest mt-1">
                  renaissance
                </span>
              </h2>
              
              <div className="space-y-4 font-sans text-brand-muted font-light leading-relaxed">
                <p>
                  At Renaissance Tattoo Studio, we treat the human body as a gallery. Located in the heart of Dundee, our studio serves as a sanctuary for custom-designed, fine-art tattooing.
                </p>
                <p>
                  While we welcome and undertake all styles of tattooing with the highest standards of safety, artistry, and precision, we are specifically renowned for our intricate, high-contrast <strong className="text-brand-pink">Black and Grey</strong> realism and fine line illustrations.
                </p>
                <p>
                  Every piece we create is custom-tailored to the individual, ensuring your tattoo is a completely unique reflection of your personal narrative, permanently engraved with precision.
                </p>
              </div>

              {/* Studio Info Quick Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-brand-border/50">
                <div className="flex gap-3 items-start">
                  <MapPin className="w-5 h-5 text-brand-pink flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm tracking-wider uppercase text-brand-white">Our Address</h4>
                    <p className="font-sans text-xs text-brand-muted mt-1 leading-relaxed">
                      81 King Street, Dundee,<br />DD1 2JY, United Kingdom
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-3 items-start">
                  <Clock className="w-5 h-5 text-brand-pink flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm tracking-wider uppercase text-brand-white">Hours & Status</h4>
                    <p className="font-sans text-xs text-brand-muted mt-1 leading-relaxed">
                      Tuesday – Saturday: 10AM – 6PM<br />
                      <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                        Open Now (Moderate ££)
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 items-start sm:col-span-2">
                  <Phone className="w-5 h-5 text-brand-pink flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-sm tracking-wider uppercase text-brand-white">Phone Enquiries</h4>
                    <p className="font-sans text-sm text-brand-muted mt-1 font-medium">
                      +44 1382 791443
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
