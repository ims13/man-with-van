"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function CTABanner() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#0A0F1E]">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection>
          <div className="relative rounded-3xl overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#FF6B35] via-[#E55A25] to-[#CC4A1A]" />
            <div className="absolute inset-0 bg-grid opacity-20" />
            {/* Decorative circles */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-20 -left-10 w-60 h-60 bg-black/20 rounded-full blur-2xl" />

            <div className="relative z-10 px-8 py-14 md:py-16 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-3xl md:text-4xl xl:text-5xl font-extrabold text-white mb-3 tracking-tight"
                  style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
                >
                  Ready to Move? Let&apos;s Talk.
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="text-white/80 text-lg max-w-md"
                >
                  Get your free, no-obligation quote in under 5 minutes.
                  Available 7 days a week.
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-3 flex-shrink-0"
              >
                <Link
                  href="/pricing"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-[#E55A25] font-bold rounded-xl hover:bg-white/95 transition-all duration-200 hover:shadow-xl hover:-translate-y-0.5 text-sm"
                >
                  Get Free Quote
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="tel:+14165550123"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/15 text-white font-bold rounded-xl border border-white/25 hover:bg-white/25 transition-all duration-200 hover:-translate-y-0.5 text-sm backdrop-blur-sm"
                >
                  <Phone size={15} />
                  (416) 555-0123
                </a>
              </motion.div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
