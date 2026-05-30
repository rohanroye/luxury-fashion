"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  price: string;
  category: string;
  image: string;
  detailImage: string;
  materials: string;
  description: string;
  sizes: string[];
}

const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "The Sculptural Leather Tote",
    price: "$1,890",
    category: "Leather Goods",
    image: "/images/product_bag.png",
    detailImage: "/images/product_bag.png",
    materials: "100% Calfskin Leather • Gold-tone hardware",
    description: "A structural shoulder bag crafted in Italy from premium grained calfskin. Features clean lines, an adjustable leather strap, and a sculptural gold-plated metal clasp inspired by brutalist geometry.",
    sizes: ["One Size"],
  },
  {
    id: "prod-2",
    name: "The Brutalist Wool Blazer",
    price: "$2,450",
    category: "Ready-to-Wear",
    image: "/images/lookbook_brutalist.png",
    detailImage: "/images/lookbook_brutalist.png",
    materials: "85% Virgin Wool, 15% Silk • Viscose Lining",
    description: "Double-breasted tailored coat featuring structured shoulders, clean welt pockets, and a classic silhouette with sharp, raw-edge lines. Designed for an oversized, gender-neutral fit.",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "prod-3",
    name: "Draped Oversized Knitwear",
    price: "$980",
    category: "Ready-to-Wear",
    image: "/images/collection_knitwear.png",
    detailImage: "/images/collection_knitwear.png",
    materials: "70% Merino Wool, 30% Cashmere",
    description: "Heavyweight tactile knit sweater with organic draped folds and dropped shoulder details. Ethically sourced and hand-finished in Portugal for a luxurious, comforting silhouette.",
    sizes: ["S/M", "M/L"],
  },
];

export default function NewArrivals() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [addedToBag, setAddedToBag] = useState(false);

  const handleOpenQuickView = (product: Product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    setAddedToBag(false);
  };

  const handleAddToBag = () => {
    setAddedToBag(true);
    setTimeout(() => {
      setAddedToBag(false);
      setSelectedProduct(null);
    }, 1500);
  };

  return (
    <section id="new-arrivals" className="py-24 md:py-36 bg-brand-beige">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium text-brand-slate mb-3 block">
              New Editions
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-wide font-serif text-brand-charcoal">
              The Latest Arrivals
            </h2>
          </div>
          <span className="text-[10px] tracking-widest uppercase font-medium text-brand-slate">
            [ 03 Pieces ]
          </span>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="group flex flex-col space-y-4"
            >
              {/* Product Image Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-brand-light">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 30vw"
                  className="object-cover transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />

                {/* Quick Shop Hover Overlay Button */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-[80%] opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <button
                    onClick={() => handleOpenQuickView(product)}
                    className="w-full bg-[#FFFFFF]/90 hover:bg-[#111111] hover:text-[#FFFFFF] text-brand-charcoal text-[10px] tracking-widest uppercase py-3 font-semibold transition-all duration-300 shadow-sm"
                  >
                    Quick View
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="flex justify-between items-start text-xs">
                <div className="flex flex-col space-y-1">
                  <span className="text-brand-slate uppercase text-[9px] tracking-widest font-medium">
                    {product.category}
                  </span>
                  <h3 className="font-light tracking-wide text-brand-charcoal hover:text-brand-gold transition-colors text-sm">
                    {product.name}
                  </h3>
                  <span className="text-[10px] text-brand-slate">{product.materials.split("•")[0]}</span>
                </div>
                <span className="font-medium text-brand-charcoal font-mono">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick View Slide-Out Drawer */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs"
            />

            {/* Slider container */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: [0.16, 1, 0.3, 1] as const, duration: 0.6 }}
              className="fixed top-0 right-0 h-full w-full sm:w-[500px] bg-brand-beige z-50 shadow-2xl p-8 md:p-12 overflow-y-auto flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center border-b border-brand-light pb-6">
                <span className="text-[10px] tracking-widest uppercase font-semibold text-brand-slate">
                  Product Details
                </span>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="text-brand-charcoal hover:text-brand-gold transition-colors duration-300"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>

              {/* Drawer Core Info */}
              <div className="flex-1 py-8 space-y-8">
                {/* Visual */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-light">
                  <Image
                    src={selectedProduct.image}
                    alt={selectedProduct.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Typography */}
                <div className="space-y-3">
                  <span className="text-[9px] tracking-widest uppercase text-brand-slate font-semibold block">
                    {selectedProduct.category}
                  </span>
                  <h3 className="text-2xl font-serif text-brand-charcoal tracking-wide">
                    {selectedProduct.name}
                  </h3>
                  <div className="text-lg font-mono text-brand-charcoal">
                    {selectedProduct.price}
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs text-brand-slate leading-relaxed font-light">
                  {selectedProduct.description}
                </p>

                {/* Material Tag */}
                <div className="text-[10px] text-brand-charcoal/80 uppercase tracking-wider font-semibold border-t border-brand-light pt-4">
                  Composition: <span className="font-light text-brand-slate ml-2">{selectedProduct.materials}</span>
                </div>

                {/* Sizing selection */}
                {selectedProduct.sizes[0] !== "One Size" && (
                  <div className="space-y-3">
                    <div className="text-xs uppercase tracking-widest text-brand-charcoal font-semibold">
                      Select Size
                    </div>
                    <div className="flex space-x-3">
                      {selectedProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-10 h-10 border text-xs tracking-widest flex items-center justify-center transition-all duration-300 font-medium ${
                            selectedSize === size
                              ? "border-brand-charcoal bg-brand-charcoal text-brand-beige"
                              : "border-brand-light text-brand-charcoal hover:border-brand-charcoal"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Add to Cart Action */}
              <div className="border-t border-brand-light pt-6">
                <button
                  onClick={handleAddToBag}
                  disabled={addedToBag}
                  className="w-full bg-brand-charcoal text-brand-beige text-xs uppercase tracking-widest py-4 font-semibold hover:bg-brand-gold transition-colors duration-500 flex items-center justify-center gap-2"
                >
                  {addedToBag ? (
                    <span>Added to Bag</span>
                  ) : (
                    <>
                      <ShoppingBag size={14} />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
