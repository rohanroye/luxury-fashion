"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function Lookbook() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Parallax transform variables
  const yImage = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const yText = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section
      ref={containerRef}
      id="lookbook"
      className="relative h-[80vh] md:h-[100vh] w-full overflow-hidden bg-brand-charcoal flex items-center justify-center"
    >
      {/* Background Parallax Layer */}
      <motion.div
        style={{ y: yImage }}
        className="absolute -top-[15%] left-0 w-full h-[130%] z-0"
      >
        <div className="absolute inset-0 bg-black/45 z-10" />
        <Image
          src="/images/lookbook_brutalist.png"
          alt="Maison Vallier lookbook photography"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Typography Overlay */}
      <motion.div
        style={{ y: yText }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="relative z-20 text-center max-w-3xl px-6 flex flex-col items-center space-y-6"
      >
        <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium text-brand-beige/70">
          The Immersive Editorial
        </span>
        
        <h2 className="text-3xl md:text-6xl font-light tracking-wide font-serif text-brand-beige leading-tight">
          “To dress is to build. The body is the structure; the fabric, our clay.”
        </h2>

        <div className="w-10 h-[1px] bg-brand-gold my-4" />

        <p className="text-[10px] md:text-xs uppercase tracking-[0.25em] text-brand-light/80 font-medium font-sans">
          Maison Vallier — Volume 01 / Lookbook
        </p>
      </motion.div>
    </section>
  );
}
