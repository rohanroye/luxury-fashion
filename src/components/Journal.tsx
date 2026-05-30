"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
}

const SECONDARY_ARTICLES: Article[] = [
  {
    id: "art-2",
    title: "Brutalist Forms & Fabric Folds: The Interplay of Concrete and Silk",
    category: "Art Direction",
    date: "April 2026",
    excerpt: "Exploring the aesthetic parallels between mid-century raw concrete architecture and the structural tailoring of modern draped silhouettes.",
  },
  {
    id: "art-3",
    title: "The Architecture of a Seam: Inside the Atelier's Structural Design",
    category: "Craftsmanship",
    date: "March 2026",
    excerpt: "A look at the painstaking process of creating seamless lines and hidden support structures within Maison Vallier's signature outerwear.",
  },
];

export default function Journal() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="journal" className="py-24 md:py-36 bg-brand-beige">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-4">
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium text-brand-slate mb-3 block">
              The Gazette
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-wide font-serif text-brand-charcoal">
              Maison Journal
            </h2>
          </div>
          <span className="text-[10px] tracking-widest uppercase font-medium text-brand-slate">
            Selected Articles — Vol 01
          </span>
        </div>

        {/* Magazine Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16 items-start"
        >
          {/* Main Feature Article (Left) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-7 flex flex-col space-y-6 group cursor-pointer"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-light">
              <Image
                src="/images/journal_cover.png"
                alt="The Art of Draping cover photo"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-[1.8s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-4 text-[9px] uppercase tracking-widest text-brand-slate font-semibold">
                <span>Design Philosophy</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span>May 2026</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-serif text-brand-charcoal font-light tracking-wide group-hover:text-brand-gold transition-colors duration-300">
                The Art of Draping: An Analysis of Fluid Silhouettes
              </h3>
              <p className="text-xs text-brand-slate leading-relaxed font-light max-w-2xl">
                An investigation into the tactile interface between knit and architectural silhouette. Discover how our studio models fabric against raw geometry to achieve modern comfort.
              </p>
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-semibold border-b border-brand-charcoal/30 pb-0.5 group-hover:border-brand-charcoal transition-all">
                Read Article
              </div>
            </div>
          </motion.div>

          {/* Secondary Articles List (Right) */}
          <div className="lg:col-span-5 flex flex-col space-y-12 lg:pl-8">
            {SECONDARY_ARTICLES.map((article) => (
              <motion.div
                key={article.id}
                variants={itemVariants}
                className="flex flex-col space-y-4 group cursor-pointer border-t border-brand-light pt-8 first:border-0 first:pt-0"
              >
                <div className="flex items-center space-x-4 text-[9px] uppercase tracking-widest text-brand-slate font-semibold">
                  <span>{article.category}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-light" />
                  <span>{article.date}</span>
                </div>
                <h3 className="text-xl font-serif text-brand-charcoal font-light tracking-wide group-hover:text-brand-gold transition-colors duration-300">
                  {article.title}
                </h3>
                <p className="text-xs text-brand-slate leading-relaxed font-light">
                  {article.excerpt}
                </p>
                <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-semibold w-fit border-b border-brand-charcoal/30 pb-0.5 group-hover:border-brand-charcoal transition-all">
                  Read Article
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
