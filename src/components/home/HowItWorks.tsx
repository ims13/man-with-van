"use client";

import { motion } from "framer-motion";
import { PhoneCall, ClipboardList, Truck, PartyPopper } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const steps = [
  {
    icon: PhoneCall,
    step: "01",
    title: "Get in Touch",
    description: "Call us or fill out our quick online quote form. We'll respond within 30 minutes with a competitive, fixed price.",
  },
  {
    icon: ClipboardList,
    step: "02",
    title: "Book Your Move",
    description: "Choose your date and time. We'll confirm your booking instantly and send a detailed confirmation email.",
  },
  {
    icon: Truck,
    step: "03",
    title: "We Show Up",
    description: "Our uniformed, professional team arrives on time with all the equipment needed for a smooth, safe move.",
  },
  {
    icon: PartyPopper,
    step: "04",
    title: "Enjoy Your New Space",
    description: "Everything placed exactly where you want it. We don't leave until you're completely satisfied.",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-24 overflow-hidden bg-[#060B17]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      <div className="absolute right-0 top-1/2 w-[400px] h-[400px] bg-[#FF6B35]/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="section-label mb-4 inline-flex">How It Works</span>
          <h2
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            Moving is Simple{" "}
            <span className="text-gradient-orange">in 4 Steps</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            We&apos;ve streamlined the moving process so you can focus on
            settling in, not stressing out.
          </p>
        </AnimatedSection>

        <div className="relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-[#FF6B35]/25 to-transparent" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <AnimatedSection key={i} delay={i * 0.12} direction="up">
                <div className="relative flex flex-col items-center text-center group">
                  {/* Step badge */}
                  <div className="relative mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FF6B35]/20 to-[#FF6B35]/5 border border-[#FF6B35]/20 flex items-center justify-center transition-all duration-300 group-hover:border-[#FF6B35]/50 group-hover:shadow-lg group-hover:shadow-orange-500/20"
                    >
                      <step.icon size={26} className="text-[#FF6B35]" />
                    </motion.div>
                    <span
                      className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-[#0A0F1E] border-2 border-[#FF6B35] flex items-center justify-center text-[10px] font-bold text-[#FF6B35]"
                      style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
                    >
                      {step.step}
                    </span>
                  </div>
                  <h3
                    className="text-lg font-bold mb-3"
                    style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
