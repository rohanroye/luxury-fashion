"use client";

import { motion } from "framer-motion";

export default function BrandStory() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <section id="brand-story" className="py-24 md:py-40 bg-[#FFFFFF] overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-150px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start"
        >
          {/* Header Tag / Small Title */}
          <div className="lg:col-span-3">
            <motion.span
              variants={itemVariants}
              className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium text-brand-slate block"
            >
              The Philosophy
            </motion.span>
          </div>

          {/* Large Title & Body Text */}
          <div className="lg:col-span-9 space-y-12 md:space-y-16">
            <motion.h3
              variants={itemVariants}
              className="text-4xl md:text-6xl font-light tracking-wide font-serif text-brand-charcoal leading-tight max-w-4xl"
            >
              Garments in conversation with form, architecture, and space.
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              <motion.div variants={itemVariants} className="space-y-6">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-brand-charcoal">
                  01 / Radical Simplicity
                </h4>
                <p className="text-sm md:text-base font-light text-brand-slate leading-relaxed">
                  Founded with a commitment to pure materials and structural integrity, Maison Vallier represents a dialogue between soft drapery and concrete lines. We believe in radical simplification—where luxury is defined not by ornamentation, but by the relationship between the fiber, the pattern, and the individual.
                </p>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-6">
                <h4 className="text-xs uppercase tracking-widest font-semibold text-brand-charcoal">
                  02 / Artisanal Precision
                </h4>
                <p className="text-sm md:text-base font-light text-brand-slate leading-relaxed">
                  Every silhouette is meticulously constructed through months of drapery draping and structural design testing in our studio. We work exclusively with certified European weaving mills, blending traditional loom techniques with cutting-edge modern pattern making.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
