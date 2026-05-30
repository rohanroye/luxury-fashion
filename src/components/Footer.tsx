"use client";

import Link from "next/link";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-brand-charcoal text-brand-beige py-16 md:py-24 border-t border-brand-light/10">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8 mb-16 md:mb-24">
          {/* Client Relations */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-brand-light/60 font-semibold">
              Client Services
            </h4>
            <ul className="space-y-2 text-xs font-light text-brand-beige/80">
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Contact Us</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Book an Appointment</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Shipping & Returns</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Product Care Guide</Link>
              </li>
            </ul>
          </div>

          {/* The House */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-brand-light/60 font-semibold">
              The House
            </h4>
            <ul className="space-y-2 text-xs font-light text-brand-beige/80">
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">The Atelier</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Design Philosophy</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Careers</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Press Relations</Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-brand-light/60 font-semibold">
              Legal Info
            </h4>
            <ul className="space-y-2 text-xs font-light text-brand-beige/80">
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Terms & Conditions</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Privacy Guidelines</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Accessibility Statement</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-brand-gold transition-colors duration-300">Cookie Preferences</Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div className="space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-brand-light/60 font-semibold">
              Social Index
            </h4>
            <ul className="space-y-2 text-xs font-light text-brand-beige/80">
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors duration-300">Instagram</a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors duration-300">Pinterest</a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors duration-300">YouTube</a>
              </li>
              <li>
                <a href="#" className="hover:text-brand-gold transition-colors duration-300">Journal Index</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Divider */}
        <div className="border-t border-brand-light/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Country Selector */}
          <div className="flex items-center space-x-2 text-[9px] uppercase tracking-widest text-brand-light/50 font-medium">
            <span>United States</span>
            <span className="w-1 h-1 rounded-full bg-brand-light/30" />
            <span>English (USD)</span>
          </div>

          {/* Copyright */}
          <div className="text-[9px] uppercase tracking-[0.2em] text-brand-light/40 font-medium text-center">
            © {new Date().getFullYear()} Maison Vallier. Crafted with timless precision.
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="text-[9px] uppercase tracking-widest text-brand-light/50 hover:text-brand-gold transition-colors font-medium flex items-center gap-1.5 group"
          >
            Back to Top
            <svg
              className="w-3 h-3 transform transition-transform group-hover:-translate-y-0.5 duration-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
