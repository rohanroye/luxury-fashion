"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function FeaturedCollection() {
  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.6, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="collection" className="py-24 md:py-36 bg-brand-beige overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={textVariants}
            className="max-w-xl"
          >
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium text-brand-slate mb-3 block">
              Editorial Volume 01
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-wide font-serif text-brand-charcoal">
              Structural Weaves & Tailoring
            </h2>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={textVariants}
          >
            <a
              href="#new-arrivals"
              className="text-xs uppercase tracking-widest font-semibold border-b border-brand-charcoal/30 pb-1 hover:border-brand-charcoal transition-all duration-300 hover:text-brand-gold text-brand-charcoal"
            >
              View All Pieces
            </a>
          </motion.div>
        </div>

        {/* Editorial Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-16 items-start">
          {/* Left Block - Large, Tall Editorial Look */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={imageVariants}
            className="lg:col-span-7 flex flex-col space-y-4"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-brand-light group">
              <Image
                src="/images/lookbook_brutalist.png"
                alt="Sculptural double-breasted coat in concrete space"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              {/* Soft overlay on hover */}
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            </div>
            <div className="flex justify-between items-baseline text-xs text-brand-charcoal font-light pt-2">
              <span className="font-serif italic text-base tracking-wide">Look 07 — The Structured Blazer</span>
              <span className="tracking-widest uppercase text-[10px] text-brand-slate">Wool & Silk Crepe</span>
            </div>
          </motion.div>

          {/* Right Column - Text Philosophy & Secondary Product Image */}
          <div className="lg:col-span-5 flex flex-col space-y-16 md:space-y-24 lg:pt-16">
            {/* Editorial Philosophy Statement */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={textVariants}
              className="border-l border-brand-light pl-6 md:pl-10 space-y-6 max-w-md"
            >
              <p className="text-serif font-light text-brand-charcoal/80 text-lg md:text-xl leading-relaxed italic">
                “We explore the intersection between brutalist structural form and the organic fluidity of the human body. Contrast is found in wool canvases layered against cashmere drapery.”
              </p>
              <div className="text-[10px] tracking-widest uppercase text-brand-slate font-medium">
                Maison Vallier Design Studio
              </div>
            </motion.div>

            {/* Knitwear Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={imageVariants}
              className="flex flex-col space-y-4"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-brand-light group">
                <Image
                  src="/images/collection_knitwear.png"
                  alt="Draped raw cotton knit detail"
                  fill
                  sizes="(max-width: 1024px) 100vw, 35vw"
                  className="object-cover transition-transform duration-[2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              </div>
              <div className="flex justify-between items-baseline text-xs text-brand-charcoal font-light pt-2">
                <span className="font-serif italic text-base tracking-wide">Look 12 — Oversized Handknit Wool</span>
                <span className="tracking-widest uppercase text-[10px] text-brand-slate">100% Cashmere</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
