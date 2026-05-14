"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Search, CheckCircle2, ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CTABanner from "@/components/home/CTABanner";

const gtaAreas = {
  "City of Toronto": ["Downtown Core", "North York", "Scarborough", "Etobicoke", "East York", "York", "Toronto Islands"],
  "Durham Region": ["Ajax", "Pickering", "Whitby", "Oshawa", "Clarington", "Scugog", "Uxbridge"],
  "York Region": ["Vaughan", "Markham", "Richmond Hill", "Newmarket", "Aurora", "King", "East Gwillimbury"],
  "Peel Region": ["Mississauga", "Brampton", "Caledon", "Port Credit", "Streetsville", "Malton", "Bolton"],
  "Halton Region": ["Oakville", "Burlington", "Milton", "Georgetown", "Acton", "Waterdown", "Campbellville"],
};

const ukCities = [
  { city: "Hamilton", time: "~1h" },
  { city: "Barrie", time: "~1h 15m" },
  { city: "Kitchener", time: "~1h 30m" },
  { city: "London, ON", time: "~2h" },
  { city: "Kingston", time: "~2h 30m" },
  { city: "Ottawa", time: "~4h 30m" },
  { city: "Niagara Falls", time: "~1h 30m" },
  { city: "Guelph", time: "~1h 15m" },
];

export default function AreasClient() {
  const [search, setSearch] = useState("");
  const [checked, setChecked] = useState<string | null>(null);

  const handleCheck = () => {
    if (search.trim()) {
      setChecked(search.trim());
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-[#0A0F1E]">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#FF6B35]/7 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
            <span className="section-label">Coverage</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            We Come To{" "}
            <span className="text-gradient-orange">You, Anywhere</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="text-xl text-white/55 max-w-2xl mx-auto mb-10">
            Covering the entire Greater Toronto Area plus long-distance moves across Ontario and Canada.
          </motion.p>

          {/* Postal code checker */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="max-w-md mx-auto"
          >
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                <input
                  type="text"
                  placeholder="Enter your postal code..."
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setChecked(null); }}
                  onKeyDown={(e) => e.key === "Enter" && handleCheck()}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF6B35]/50 transition-all"
                />
              </div>
              <button onClick={handleCheck} className="btn-primary !py-3.5 !px-5 flex-shrink-0 !text-sm">
                Check
              </button>
            </div>
            {checked && (
              <motion.div
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className="mt-3 flex items-center gap-2 text-sm glass-card rounded-xl px-4 py-3"
              >
                <CheckCircle2 size={16} className="text-[#10D9A0]" />
                <span className="text-white/80">Great news! We cover <strong className="text-white">{checked.toUpperCase()}</strong>. <Link href="/pricing" className="text-[#FF6B35] underline">Get a quote →</Link></span>
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* GTA areas grid */}
      <section className="py-16 bg-[#060B17]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl font-extrabold mb-3" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>
              All GTA Regions <span className="text-gradient-orange">Covered</span>
            </h2>
            <p className="text-white/50">We operate across the entire GTA and surrounding regions, 7 days a week.</p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {Object.entries(gtaAreas).map(([zone, areas], zi) => (
              <AnimatedSection key={zone} delay={zi * 0.08}>
                <div className="glass-card rounded-2xl p-5">
                  <h3 className="text-xs font-bold text-[#FF6B35] uppercase tracking-widest mb-3">{zone}</h3>
                  <ul className="flex flex-col gap-1.5">
                    {areas.map((area) => (
                      <li key={area} className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
                        <MapPin size={11} className="text-[#FF6B35] flex-shrink-0" />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Ontario & Canada cities */}
      <section className="py-16 bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <span className="section-label mb-4 inline-flex">Long Distance</span>
            <h2 className="text-3xl font-extrabold mb-3" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>
              Nationwide <span className="text-gradient-orange">Moving Service</span>
            </h2>
            <p className="text-white/50 max-w-lg mx-auto">
              Moving outside the GTA? No problem. We offer long-distance moves across Ontario and Canada with the same level of care and professionalism.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ukCities.map((c, i) => (
              <AnimatedSection key={c.city} delay={i * 0.06}>
                <motion.div whileHover={{ scale: 1.04 }} className="glass-card rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/12 flex items-center justify-center flex-shrink-0">
                    <MapPin size={16} className="text-[#FF6B35]" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm">{c.city}</div>
                    <div className="text-xs text-white/40">{c.time} from Toronto</div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.3} className="text-center mt-10">
            <p className="text-white/50 mb-4">Don&apos;t see your city? Contact us for a custom quote.</p>
            <Link href="/contact" className="btn-secondary">
              Contact Us <ArrowRight size={16} />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
