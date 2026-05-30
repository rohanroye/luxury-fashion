"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type ColorOption = {
  id: string;
  name: string;
  hex: string;
  image: string;
};

const COLOR_OPTIONS: ColorOption[] = [
  { id: "c-tan", name: "Tan", hex: "#b58750", image: "/images/product_bag.png" },
  { id: "c-noir", name: "Obsidian Noir", hex: "#1c1c1c", image: "/images/lookbook_brutalist.png" },
  { id: "c-ivory", name: "Alabaster Ivory", hex: "#e5e5e2", image: "/images/collection_knitwear.png" },
];

export default function FeaturedProducts() {
  const [selectedColor, setSelectedColor] = useState<ColorOption>(COLOR_OPTIONS[0]);
  const [activeTab, setActiveTab] = useState<"details" | "dimensions" | "shipping">("details");
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section id="featured-products" className="py-24 md:py-36 bg-[#FFFFFF] overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20 items-start">
          
          {/* Left Column: Product Interactive Controls & Story */}
          <div className="lg:col-span-5 space-y-8 md:space-y-12 lg:sticky lg:top-32">
            <div>
              <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium text-brand-slate mb-3 block">
                Signature Piece
              </span>
              <h2 className="text-3xl md:text-5xl font-light tracking-wide font-serif text-brand-charcoal">
                The Sculptural Leather Tote
              </h2>
              <div className="text-xl font-mono text-brand-charcoal mt-3">$1,890</div>
            </div>

            {/* Colors Swatches */}
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-widest text-brand-slate font-semibold">
                Color: <span className="text-brand-charcoal ml-1">{selectedColor.name}</span>
              </span>
              <div className="flex space-x-4">
                {COLOR_OPTIONS.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${
                      selectedColor.id === color.id
                        ? "border-brand-charcoal scale-110"
                        : "border-brand-light hover:border-brand-charcoal"
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-full block"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Editorial Tab Switcher */}
            <div className="space-y-4 border-t border-brand-light pt-6">
              <div className="flex space-x-6 text-[10px] uppercase tracking-widest font-semibold border-b border-brand-light pb-2">
                {["details", "dimensions", "shipping"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`relative pb-2 transition-colors duration-300 ${
                      activeTab === tab ? "text-brand-charcoal" : "text-brand-slate hover:text-brand-charcoal"
                    }`}
                  >
                    {tab}
                    {activeTab === tab && (
                      <motion.div
                        layoutId="activeTabUnderline"
                        className="absolute bottom-0 left-0 w-full h-[1px] bg-brand-charcoal"
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="text-xs text-brand-slate leading-relaxed min-h-[80px] font-light">
                {activeTab === "details" && (
                  <p>
                    Hand-crafted in Italy using certified full-grain French calfskin leather. The interior is lined with rich natural split suede, featuring two internal slip pockets and a secure zippered divider compartment. Accented with raw-edge hand painting and sculptural gold-finished hardware.
                  </p>
                )}
                {activeTab === "dimensions" && (
                  <ul className="space-y-1">
                    <li>Width: 32 cm / 12.6 in</li>
                    <li>Height: 24 cm / 9.4 in</li>
                    <li>Depth: 14 cm / 5.5 in</li>
                    <li>Strap Drop: 48 - 56 cm / 18.9 - 22.0 in</li>
                  </ul>
                )}
                {activeTab === "shipping" && (
                  <p>
                    Complimentary express carbon-neutral shipping worldwide. Delivered in an FSC-certified signature gift box with a protecting organic cotton dust bag. Returns are accepted within 30 days.
                  </p>
                )}
              </div>
            </div>

            {/* Action CTA */}
            <div className="space-y-3">
              <button
                onClick={handleAdd}
                className="w-full bg-brand-charcoal text-brand-beige text-xs uppercase tracking-widest py-4 font-semibold hover:bg-brand-gold transition-colors duration-500 flex items-center justify-center gap-2"
              >
                {added ? "Added to Bag" : "Purchase Piece"}
              </button>
              <div className="text-center text-[9px] uppercase tracking-widest text-brand-slate">
                Complimentary Worldwide Shipping & Returns
              </div>
            </div>

          </div>

          {/* Right Column: Visual Showcase Carousel */}
          <div className="lg:col-span-7 relative aspect-[4/5] w-full overflow-hidden bg-brand-light group">
            {/* Smooth transition between colors based on image source */}
            <div className="relative w-full h-full">
              <Image
                src={selectedColor.image}
                alt={selectedColor.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-all duration-1000 group-hover:scale-[1.03]"
              />
            </div>
            {/* Visual Border detailing for luxury brand */}
            <div className="absolute inset-4 border border-brand-charcoal/5 pointer-events-none" />
          </div>

        </div>
      </div>
    </section>
  );
}
