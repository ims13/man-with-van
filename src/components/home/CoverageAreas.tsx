"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";

const areas = [
  "Downtown Toronto", "North York", "Scarborough", "Etobicoke",
  "Mississauga", "Brampton", "Vaughan", "Markham",
  "Richmond Hill", "Oakville", "Burlington", "Ajax",
  "Pickering", "Whitby", "Newmarket", "Aurora",
  "Milton", "Georgetown", "Hamilton", "Barrie",
];

export default function CoverageAreas() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#0A0F1E]">
      <div className="absolute inset-0 bg-grid opacity-30" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="right">
            <span className="section-label mb-5 inline-flex">Coverage Areas</span>
            <h2
              className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6"
              style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
            >
              We Cover All of{" "}
              <span className="text-gradient-orange">Greater Toronto Area</span>
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-8">
              Operating across every city in the Greater Toronto Area and surrounding regions.
              No location is too far. We also offer long-distance moves throughout Ontario and Canada.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/areas" className="btn-primary">
                View All Areas
                <ArrowRight size={16} />
              </Link>
              <Link href="/pricing" className="btn-secondary">
                Get a Quote
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="left" delay={0.15}>
            <div className="glass-card rounded-3xl p-6">
              <div className="flex flex-wrap gap-2">
                {areas.map((area, i) => (
                  <motion.div
                    key={area}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(255,107,53,0.12)" }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/6 bg-white/3 text-sm text-white/70 hover:text-white hover:border-[#FF6B35]/30 transition-all duration-200 cursor-default"
                  >
                    <MapPin size={11} className="text-[#FF6B35] flex-shrink-0" />
                    {area}
                  </motion.div>
                ))}
              </div>
              <div className="mt-5 pt-4 border-t border-white/5 text-xs text-white/30 text-center">
                + Many more areas across Ontario and Canada
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
