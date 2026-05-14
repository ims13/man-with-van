"use client";

import { motion } from "framer-motion";
import {
  Home, Building2, Package, Warehouse, Zap, Piano,
  CheckCircle2, ArrowRight, Clock, Shield, Star,
} from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CTABanner from "@/components/home/CTABanner";

const services = [
  {
    id: "house-moves",
    icon: Home,
    color: "#FF6B35",
    title: "House Removals",
    subtitle: "Full-service residential moves",
    description: "Our comprehensive house removal service handles every aspect of your move. From carefully disassembling furniture to expertly packing every room, we ensure your belongings arrive safely and you settle in with minimal fuss.",
    features: [
      "Professional disassembly and reassembly of furniture",
      "Expert packing with premium materials",
      "Specialist handling of fragile and valuable items",
      "Floor and wall protection throughout",
      "Full goods-in-transit insurance",
      "Post-move furniture placement",
    ],
    from: "$399",
  },
  {
    id: "office-moves",
    icon: Building2,
    color: "#4F8EF7",
    title: "Office Relocations",
    subtitle: "Minimise downtime, maximise efficiency",
    description: "Business moves require a different level of precision. Our commercial team works around your schedule — including weekends and out-of-hours — to ensure your business is operational as quickly as possible.",
    features: [
      "Dedicated project manager",
      "Weekend and overnight moves available",
      "IT equipment handled with specialist care",
      "Colour-coded labelling system",
      "Secure document handling",
      "Post-move setup and placement",
    ],
    from: "$649",
  },
  {
    id: "packing",
    icon: Package,
    color: "#10D9A0",
    title: "Packing Service",
    subtitle: "We do the hard part",
    description: "Let our expert packers take the most time-consuming part of your move off your plate. We bring all the materials and pack everything with the care and skill that comes from thousands of moves.",
    features: [
      "Full or partial packing available",
      "Premium boxes and bubble wrap supplied",
      "Wardrobe boxes for hanging clothes",
      "Picture and mirror packs",
      "Fragile item specialists",
      "Unpacking service also available",
    ],
    from: "$199",
  },
  {
    id: "storage",
    icon: Warehouse,
    color: "#A855F7",
    title: "Storage Solutions",
    subtitle: "Safe, secure, flexible",
    description: "Need somewhere safe for your belongings? Our partner storage facilities offer climate-controlled, 24/7 monitored units for any duration — from a single night to several months.",
    features: [
      "Climate-controlled units",
      "24/7 CCTV monitoring",
      "Flexible short and long-term contracts",
      "Various unit sizes available",
      "Collection and delivery service",
      "Contents insurance available",
    ],
    from: "$69/wk",
  },
  {
    id: "same-day",
    icon: Zap,
    color: "#F59E0B",
    title: "Same-Day Moves",
    subtitle: "When you need to move now",
    description: "Sometimes life doesn't give you much notice. Our rapid response team can mobilise within 2 hours across the GTA, handling urgent moves with the same care and professionalism as any planned job.",
    features: [
      "2-hour response time across the GTA",
      "Available 7 days a week",
      "No premium on last-minute bookings",
      "Full van options available",
      "Experienced urgent-move specialists",
      "Real-time tracking updates",
    ],
    from: "$269",
  },
  {
    id: "specialist",
    icon: Piano,
    color: "#EC4899",
    title: "Specialist Items",
    subtitle: "For the things that matter most",
    description: "Some items require more than just strong arms. Pianos, antiques, fine art, large safes, and gym equipment demand specialist knowledge, equipment, and techniques that our trained teams provide.",
    features: [
      "Piano moving (upright and grand)",
      "Fine art and antique handling",
      "Large safe relocation",
      "Gym and fitness equipment",
      "Specialist vehicle adaptations",
      "Bespoke insurance available",
    ],
    from: "POA",
  },
];

export default function ServicesClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-[#0A0F1E]">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#FF6B35]/7 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
            <span className="section-label">What We Do</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            Services Built Around{" "}
            <span className="text-gradient-orange">Your Needs</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="text-xl text-white/55 max-w-2xl mx-auto">
            From a single item to an entire office, we have the expertise to handle it with care.
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <section className="relative py-16 bg-[#060B17]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col gap-14">
          {services.map((svc, i) => (
            <AnimatedSection key={svc.id} delay={0.1}>
              <div
                id={svc.id}
                className={`glass-card rounded-3xl p-8 md:p-10 grid md:grid-cols-2 gap-10 items-center ${
                  i % 2 !== 0 ? "md:flex md:flex-row-reverse" : ""
                }`}
              >
                <div className={i % 2 !== 0 ? "md:text-right" : ""}>
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${
                      i % 2 !== 0 ? "md:ml-auto" : ""
                    }`}
                    style={{ background: `${svc.color}18` }}
                  >
                    <svc.icon size={26} style={{ color: svc.color }} />
                  </div>
                  <p className="text-xs font-semibold tracking-widest uppercase mb-2" style={{ color: svc.color }}>
                    {svc.subtitle}
                  </p>
                  <h2
                    className="text-3xl font-extrabold tracking-tight mb-4"
                    style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
                  >
                    {svc.title}
                  </h2>
                  <p className="text-white/55 leading-relaxed mb-5">{svc.description}</p>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="glass-card rounded-xl px-4 py-2 text-center">
                      <div className="text-xs text-white/40 mb-0.5">Starting from</div>
                      <div className="text-xl font-extrabold" style={{ color: svc.color, fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>{svc.from}</div>
                    </div>
                    <Link href="/pricing" className="btn-primary !py-2.5 !px-5 !text-sm">
                      Get a Quote <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
                <div>
                  <div className="glass rounded-2xl p-5">
                    <h4 className="text-sm font-semibold text-white/70 mb-4 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: svc.color }} />
                      What&apos;s included
                    </h4>
                    <ul className="flex flex-col gap-3">
                      {svc.features.map((feature, fi) => (
                        <li key={fi} className="flex items-start gap-3 text-sm text-white/65">
                          <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: svc.color }} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Quick trust signals */}
      <section className="py-16 bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { icon: Clock, text: "2-hour same-day response" },
              { icon: Shield, text: "$75k goods-in-transit insurance" },
              { icon: Star, text: "4.9/5 customer satisfaction" },
            ].map(({ icon: Icon, text }, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="glass-card rounded-2xl p-5 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/12 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-[#FF6B35]" />
                  </div>
                  <span className="font-semibold text-sm text-white/80">{text}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
