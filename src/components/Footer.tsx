"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Instagram, Facebook, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-dark border-t border-brand-border py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 pb-12 border-b border-brand-border/60">
          
          {/* Logo & Description */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-brand-border">
                <Image
                  src="/logo.jpg"
                  alt="Renaissance Tattoo Studio Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-display text-xl tracking-widest text-brand-white">
                RENAISSANCE
              </span>
            </Link>
            <p className="font-sans text-xs text-brand-muted leading-relaxed font-light uppercase tracking-wider max-w-sm">
              Custom tattooing and illustration studio based in Dundee. We focus on unique fine-art skin application, specializing in premium black and grey realism.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display text-sm uppercase tracking-widest text-brand-white">Navigation</h4>
            <ul className="space-y-2.5 font-sans text-xs uppercase tracking-wider font-light text-brand-muted">
              <li>
                <Link href="#about" className="hover:text-brand-pink transition-colors">Story & Philosophy</Link>
              </li>
              <li>
                <Link href="#gallery" className="hover:text-brand-pink transition-colors">Curated Gallery</Link>
              </li>
              <li>
                <Link href="#artists" className="hover:text-brand-pink transition-colors">Resident Artists</Link>
              </li>
              <li>
                <Link href="#booking" className="hover:text-brand-pink transition-colors">Request Consultation</Link>
              </li>
            </ul>
          </div>

          {/* Contacts & Address */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display text-sm uppercase tracking-widest text-brand-white">Connect</h4>
            <ul className="space-y-3 font-sans text-xs text-brand-muted font-light leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-pink flex-shrink-0 mt-0.5" />
                <span className="uppercase tracking-wider">
                  81 King Street, Dundee,<br />DD1 2JY, United Kingdom
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-pink flex-shrink-0" />
                <span className="font-medium text-brand-white">+44 1382 791443</span>
              </li>
              <li className="flex items-center gap-4 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 border border-brand-border hover:border-brand-pink text-brand-muted hover:text-brand-pink transition-all duration-300"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 border border-brand-border hover:border-brand-pink text-brand-muted hover:text-brand-pink transition-all duration-300"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
          <p className="font-sans text-[10px] text-brand-muted uppercase tracking-widest font-light">
            © {new Date().getFullYear()} Renaissance Tattoo Studio. All rights reserved. Dundee, UK.
          </p>
          
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 font-display text-[10px] tracking-widest uppercase text-brand-pink hover:text-brand-white transition-colors group"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
