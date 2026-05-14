"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock3,
  BadgeDollarSign,
  Users,
  Star,
  Headphones,
} from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Fully Insured",
    description: "Every move is covered by comprehensive $75,000 goods-in-transit and public liability insurance.",
  },
  {
    icon: Clock3,
    title: "Always On Time",
    description: "98% on-time arrival rate. We respect your schedule and never keep you waiting.",
  },
  {
    icon: BadgeDollarSign,
    title: "Fixed Pricing",
    description: "No hidden fees, no surprises. The price you're quoted is the price you pay. Always.",
  },
  {
    icon: Users,
    title: "Vetted Professionals",
    description: "Every team member is background-checked, uniformed, and trained to the highest standards.",
  },
  {
    icon: Star,
    title: "5-Star Service",
    description: "Consistently rated 4.9/5 across Google, Trustpilot, and Checkatrade. Our reviews speak for themselves.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our customer service team is available around the clock to answer questions and resolve any concerns.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#0A0F1E]">
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#FF6B35]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <AnimatedSection direction="right">
              <span className="section-label mb-5 inline-flex">Why Choose Us</span>
              <h2
                className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6"
                style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
              >
                The Moving Company{" "}
                <span className="text-gradient-orange">Toronto Trusts</span>
              </h2>
              <p className="text-white/50 text-lg leading-relaxed mb-8">
                We&apos;ve spent a decade building a reputation for reliability,
                care, and professionalism. Here&apos;s why over 5,000 customers
                have chosen us for their most important moves.
              </p>
            </AnimatedSection>

            {/* Trust bar */}
            <AnimatedSection direction="right" delay={0.15}>
              <div className="flex items-center gap-4 p-4 glass-card rounded-2xl">
                <div className="flex -space-x-2">
                  {["#FF6B35", "#4F8EF7", "#10D9A0", "#A855F7"].map((color, i) => (
                    <div
                      key={i}
                      className="w-9 h-9 rounded-full border-2 border-[#0A0F1E] flex items-center justify-center text-xs font-bold text-white"
                      style={{ background: color, zIndex: 4 - i }}
                    >
                      {["J", "S", "M", "R"][i]}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Joined by 5,000+ happy customers</div>
                  <div className="flex items-center gap-1 mt-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} className="fill-[#FF6B35] text-[#FF6B35]" />
                    ))}
                    <span className="text-xs text-white/40 ml-1">4.9 average</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Grid of reasons */}
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((reason, i) => (
              <AnimatedSection key={i} delay={i * 0.08} direction="left">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="glass-card rounded-2xl p-5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/12 flex items-center justify-center mb-4 group-hover:bg-[#FF6B35]/20 transition-colors duration-300">
                    <reason.icon size={18} className="text-[#FF6B35]" />
                  </div>
                  <h4
                    className="font-bold text-sm mb-2"
                    style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
                  >
                    {reason.title}
                  </h4>
                  <p className="text-white/45 text-xs leading-relaxed">{reason.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
