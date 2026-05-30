"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail("");
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="py-24 md:py-36 bg-[#FFFFFF] border-t border-brand-light/30">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        
        {/* Title & Info */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as const }}
          className="max-w-xl space-y-4 mb-12"
        >
          <span className="text-[10px] md:text-xs uppercase tracking-[0.4em] font-medium text-brand-slate block">
            Correspondence
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-wide font-serif text-brand-charcoal">
            The Vallier Circle
          </h2>
          <p className="text-xs text-brand-slate leading-relaxed font-light">
            Register to receive digital lookbooks, private previews of seasonal editions, and updates regarding our Parisian atelier.
          </p>
        </motion.div>

        {/* Minimalist Input Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full max-w-md flex flex-col items-center space-y-4"
        >
          <div className="w-full relative flex items-center border-b border-brand-charcoal/30 py-2 group focus-within:border-brand-charcoal transition-colors duration-500">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full bg-transparent text-xs text-brand-charcoal placeholder-brand-slate/60 tracking-wider font-light focus:outline-none pr-8 py-1"
            />
            <button
              type="submit"
              disabled={submitted}
              className="absolute right-0 text-brand-charcoal hover:text-brand-gold transition-colors duration-300"
              aria-label="Subscribe"
            >
              {submitted ? (
                <span className="text-[9px] uppercase tracking-widest font-semibold text-brand-gold animate-pulse">
                  Submitted
                </span>
              ) : (
                <ArrowRight size={16} strokeWidth={1.5} className="transform transition-transform group-hover:translate-x-1 duration-300" />
              )}
            </button>
          </div>

          {/* Small print */}
          <span className="text-[9px] text-brand-slate font-light tracking-wide">
            By registering, you consent to our terms and privacy guidelines. You may unsubscribe at any time.
          </span>
        </motion.form>

      </div>
    </section>
  );
}
