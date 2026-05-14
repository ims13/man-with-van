"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, Building2, Package, Warehouse, Zap, Piano, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const services = [
  {
    icon: Home,
    title: "House Removals",
    description: "Complete home moving service with professional packing, loading, and unloading. We handle everything so you don't have to.",
    color: "#FF6B35",
    href: "/services#house-moves",
  },
  {
    icon: Building2,
    title: "Office Relocations",
    description: "Minimise business downtime with our efficient commercial moving teams. Weekend and out-of-hours moves available.",
    color: "#4F8EF7",
    href: "/services#office-moves",
  },
  {
    icon: Package,
    title: "Packing Service",
    description: "Our expert packers protect your belongings with premium materials. Fragile item specialists on every crew.",
    color: "#10D9A0",
    href: "/services#packing",
  },
  {
    icon: Warehouse,
    title: "Storage Solutions",
    description: "Secure, climate-controlled storage facilities for short or long-term needs. 24/7 access available.",
    color: "#A855F7",
    href: "/services#storage",
  },
  {
    icon: Zap,
    title: "Same-Day Moves",
    description: "Need to move today? Our rapid response team is ready to mobilise within 2 hours across the GTA.",
    color: "#F59E0B",
    href: "/services#same-day",
  },
  {
    icon: Piano,
    title: "Specialist Items",
    description: "Pianos, antiques, artwork, and heavy items moved safely with specialist equipment and trained crews.",
    color: "#EC4899",
    href: "/services#specialist",
  },
];

export default function ServicesCards() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[#0A0F1E]" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[400px] bg-blue-600/4 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-14">
          <span className="section-label mb-4 inline-flex">Our Services</span>
          <h2
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            Everything You Need to{" "}
            <span className="text-gradient-orange">Move With Confidence</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            From a single item to an entire office, we&apos;ve got the expertise,
            equipment, and team to get it done right.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <Link href={svc.href}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.01 }}
                  transition={{ duration: 0.3 }}
                  className="glass-card rounded-2xl p-6 h-full group cursor-pointer"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${svc.color}18` }}
                  >
                    <svc.icon size={22} style={{ color: svc.color }} />
                  </div>
                  <h3
                    className="text-lg font-bold mb-3 group-hover:text-[#FF6B35] transition-colors"
                    style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
                  >
                    {svc.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-5">
                    {svc.description}
                  </p>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-[#FF6B35] group-hover:gap-3 transition-all duration-200">
                    Learn more <ArrowRight size={14} />
                  </span>
                </motion.div>
              </Link>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5} className="text-center mt-10">
          <Link href="/services" className="btn-secondary">
            View All Services
            <ArrowRight size={16} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
