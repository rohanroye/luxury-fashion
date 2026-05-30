"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Transform coordinates for subtle premium parallax scrolling
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const titleLines = ["Sculptural", "Form & Space"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.5,
      },
    },
  };

  const lineVariants = {
    hidden: { y: "100%" },
    visible: {
      y: 0,
      transition: {
        duration: 1.5,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  const ctaVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const,
        delay: 1.2,
      },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100dvh] overflow-hidden flex items-end justify-start bg-brand-charcoal"
    >
      {/* Background Image Container with Scroll Parallax & Zoom Reveal */}
      <motion.div
        style={{ y: imageY, opacity }}
        className="absolute inset-0 w-full h-full"
      >
        <div className="absolute inset-0 bg-black/35 z-10" />
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative w-full h-full"
        >
          <Image
            src="/images/hero_editorial.png"
            alt="Maison Vallier winter collection editorial"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%]"
          />
        </motion.div>
      </motion.div>

      {/* Hero Typography & CTA */}
      <motion.div
        style={{ y: textY }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 w-full max-w-[1800px] mx-auto px-6 md:px-12 pb-16 md:pb-24 select-none pointer-events-none"
      >
        <div className="max-w-2xl md:max-w-4xl text-brand-beige">
          <span className="inline-block text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium mb-4 text-brand-light/80">
            L'Édition D'Hiver 2026
          </span>

          <h1 className="text-5xl md:text-8xl font-light tracking-wide font-serif mb-8 leading-tight">
            {titleLines.map((line, index) => (
              <span key={index} className="block overflow-hidden h-[1.15em] relative">
                <motion.span
                  variants={lineVariants}
                  className="inline-block origin-bottom"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div variants={ctaVariants} className="pointer-events-auto mt-4">
            <a
              href="#collection"
              className="inline-flex items-center group relative overflow-hidden border border-brand-beige/30 bg-transparent px-8 py-4 text-xs uppercase tracking-widest text-brand-beige transition-colors duration-700 hover:border-brand-beige hover:text-brand-charcoal"
            >
              {/* Slide background on hover */}
              <span className="absolute inset-0 bg-brand-beige translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
              <span className="relative z-10 flex items-center gap-2">
                Explore Collection
                <svg
                  className="w-3 h-3 transform transition-transform duration-500 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative vertical coordinates - luxury detail */}
      <div className="absolute bottom-10 right-12 z-20 hidden md:flex items-center space-x-4 text-[9px] text-brand-beige/50 tracking-[0.25em] uppercase">
        <span>48.8566° N, 2.3522° E</span>
        <span className="w-8 h-[1px] bg-brand-beige/30" />
        <span>Paris, FR</span>
      </div>
    </section>
  );
}
