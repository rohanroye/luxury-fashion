"use client";

import { useState, useEffect } from "react";
import { Search, ShoppingBag, Menu, X, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
          isScrolled
            ? "py-4 luxury-blur border-b border-brand-light/20 shadow-xs"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs uppercase tracking-widest font-medium">
            <Link href="#collection" className="relative py-1 group overflow-hidden">
              <span className="inline-block transition-transform duration-500 group-hover:-translate-y-full">Collection</span>
              <span className="absolute left-0 top-full inline-block transition-transform duration-500 group-hover:-translate-y-full text-brand-gold">Collection</span>
            </Link>
            <Link href="#new-arrivals" className="relative py-1 group overflow-hidden">
              <span className="inline-block transition-transform duration-500 group-hover:-translate-y-full">Ready-to-Wear</span>
              <span className="absolute left-0 top-full inline-block transition-transform duration-500 group-hover:-translate-y-full text-brand-gold">Ready-to-Wear</span>
            </Link>
            <Link href="#lookbook" className="relative py-1 group overflow-hidden">
              <span className="inline-block transition-transform duration-500 group-hover:-translate-y-full">Lookbook</span>
              <span className="absolute left-0 top-full inline-block transition-transform duration-500 group-hover:-translate-y-full text-brand-gold">Lookbook</span>
            </Link>
            <Link href="#journal" className="relative py-1 group overflow-hidden">
              <span className="inline-block transition-transform duration-500 group-hover:-translate-y-full">Journal</span>
              <span className="absolute left-0 top-full inline-block transition-transform duration-500 group-hover:-translate-y-full text-brand-gold">Journal</span>
            </Link>
          </nav>

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden text-brand-charcoal hover:text-brand-gold transition-colors duration-300"
            aria-label="Open menu"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>

          {/* Centered Brand Identity */}
          <Link
            href="/"
            className="text-lg md:text-2xl font-light tracking-[0.35em] uppercase font-serif text-brand-charcoal hover:opacity-80 transition-opacity"
          >
            Maison Vallier
          </Link>

          {/* Action Menu (Desktop) */}
          <div className="flex items-center space-x-6 text-xs uppercase tracking-widest font-medium">
            <button className="hidden sm:flex items-center space-x-2 text-brand-charcoal hover:text-brand-gold transition-colors duration-300">
              <Search size={16} strokeWidth={1.5} />
              <span className="hidden md:inline text-[10px]">Search</span>
            </button>
            <button className="hidden sm:flex items-center space-x-2 text-brand-charcoal hover:text-brand-gold transition-colors duration-300">
              <User size={16} strokeWidth={1.5} />
              <span className="hidden md:inline text-[10px]">Sign In</span>
            </button>
            <button className="flex items-center space-x-2 text-brand-charcoal hover:text-brand-gold transition-colors duration-300 relative">
              <ShoppingBag size={16} strokeWidth={1.5} />
              <span className="text-[10px]">Bag (0)</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-brand-beige flex flex-col justify-between p-8 md:p-16"
          >
            <div className="flex justify-between items-center w-full">
              <span className="text-sm font-light tracking-[0.2em] uppercase font-serif">Maison Vallier</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-charcoal hover:text-brand-gold transition-colors duration-300"
                aria-label="Close menu"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Links with cascade animation */}
            <nav className="flex flex-col space-y-6 md:space-y-8 my-auto text-3xl md:text-5xl font-serif font-light tracking-wide pl-4">
              {["Collection", "Ready-to-Wear", "Lookbook", "Journal", "Brand Story"].map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="hover:text-brand-gold hover:italic transition-all duration-300"
                  >
                    {item}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Mobile Footer Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex justify-between items-end border-t border-brand-light pt-6 text-[10px] tracking-widest uppercase font-medium"
            >
              <div className="flex flex-col space-y-2">
                <span>Client Relations</span>
                <span>Store Locator</span>
              </div>
              <div>
                <span>© {new Date().getFullYear()} Vallier</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
