"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight, Zap, Star, Building2 } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const plans = [
  {
    icon: Zap,
    name: "Man & Van",
    price: "$75",
    unit: "/hour",
    description: "Perfect for single items, small loads, or student moves.",
    color: "#F59E0B",
    features: [
      "1 professional mover",
      "Transit van included",
      "Loading & unloading",
      "2-hour minimum booking",
      "Basic insurance included",
      "Online tracking",
    ],
    popular: false,
  },
  {
    icon: Star,
    name: "Home Move",
    price: "$399",
    unit: " fixed",
    description: "Our most popular package for 1–3 bedroom homes.",
    color: "#FF6B35",
    features: [
      "2 professional movers",
      "Large Luton van",
      "Full packing service",
      "Disassembly & reassembly",
      "Floor & wall protection",
      "$75k insurance",
      "Free follow-up call",
    ],
    popular: true,
  },
  {
    icon: Building2,
    name: "Office Move",
    price: "$649",
    unit: " from",
    description: "Complete commercial relocation with dedicated project manager.",
    color: "#4F8EF7",
    features: [
      "Dedicated project manager",
      "Multiple vans & crew",
      "IT equipment handling",
      "Out-of-hours available",
      "Colour-coded system",
      "Business liability cover",
      "Priority support",
    ],
    popular: false,
  },
];

const formFields = [
  { label: "Full Name", type: "text", placeholder: "John Smith", name: "name" },
  { label: "Email Address", type: "email", placeholder: "john@example.com", name: "email" },
  { label: "Phone Number", type: "tel", placeholder: "(416) 555-0000", name: "phone" },
  { label: "Moving From", type: "text", placeholder: "Postal code or area", name: "from" },
  { label: "Moving To", type: "text", placeholder: "Postal code or area", name: "to" },
];

export default function PricingClient() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({
    name: "", email: "", phone: "", from: "", to: "", service: "House Move", date: "", notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-[#0A0F1E]">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#FF6B35]/7 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
            <span className="section-label">Transparent Pricing</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            No Surprises.{" "}
            <span className="text-gradient-orange">Just Fair Prices.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="text-xl text-white/55 max-w-2xl mx-auto">
            We believe in fixed, transparent pricing. What you&apos;re quoted is exactly what you pay.
          </motion.p>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-16 bg-[#060B17]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-3 gap-6 items-stretch">
            {plans.map((plan, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className={`relative glass-card rounded-3xl p-7 h-full flex flex-col ${
                    plan.popular ? "border-[#FF6B35]/35 shadow-xl shadow-orange-500/10" : ""
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                      <span className="bg-gradient-to-r from-[#FF6B35] to-[#E55A25] text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: `${plan.color}18` }}>
                    <plan.icon size={22} style={{ color: plan.color }} />
                  </div>
                  <h3 className="text-xl font-extrabold mb-2" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>{plan.name}</h3>
                  <p className="text-white/50 text-sm mb-5">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-4xl font-extrabold" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)", color: plan.color }}>
                      {plan.price}
                    </span>
                    <span className="text-white/40 text-sm">{plan.unit}</span>
                  </div>
                  <ul className="flex flex-col gap-3 mb-7 flex-1">
                    {plan.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-3 text-sm text-white/65">
                        <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: plan.color }} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#get-quote"
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 ${
                      plan.popular
                        ? "bg-gradient-to-r from-[#FF6B35] to-[#E55A25] text-white shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40"
                        : "glass border border-white/10 text-white hover:border-white/20"
                    }`}
                  >
                    Get This Quote <ArrowRight size={14} />
                  </a>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Quote form */}
      <section id="get-quote" className="relative py-20 bg-[#0A0F1E]">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative max-w-2xl mx-auto px-6">
          <AnimatedSection className="text-center mb-12">
            <span className="section-label mb-4 inline-flex">Free Quote</span>
            <h2 className="text-4xl font-extrabold tracking-tight mb-4" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>
              Get Your <span className="text-gradient-orange">Free Quote</span>
            </h2>
            <p className="text-white/50">We&apos;ll respond within 30 minutes during business hours.</p>
          </AnimatedSection>

          {submitted ? (
            <AnimatedSection>
              <div className="glass-card rounded-3xl p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-[#FF6B35]/15 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} className="text-[#FF6B35]" />
                </div>
                <h3 className="text-2xl font-extrabold mb-3" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>Quote Request Sent!</h3>
                <p className="text-white/55">We&apos;ll be in touch within 30 minutes with your personalised quote.</p>
              </div>
            </AnimatedSection>
          ) : (
            <AnimatedSection>
              <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-8 flex flex-col gap-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {formFields.map((field) => (
                    <div key={field.name}>
                      <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">{field.label}</label>
                      <input
                        type={field.type}
                        name={field.name}
                        placeholder={field.placeholder}
                        value={formData[field.name]}
                        onChange={handleChange}
                        required
                        className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF6B35]/50 focus:bg-[#FF6B35]/5 transition-all duration-200"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">Service Type</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF6B35]/50 transition-all duration-200 appearance-none"
                  >
                    <option value="House Move" className="bg-[#0A0F1E]">House Move</option>
                    <option value="Office Relocation" className="bg-[#0A0F1E]">Office Relocation</option>
                    <option value="Man & Van" className="bg-[#0A0F1E]">Man &amp; Van</option>
                    <option value="Packing Service" className="bg-[#0A0F1E]">Packing Service</option>
                    <option value="Storage" className="bg-[#0A0F1E]">Storage</option>
                    <option value="Specialist Item" className="bg-[#0A0F1E]">Specialist Item</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">Preferred Move Date</label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF6B35]/50 transition-all duration-200"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-white/60 mb-1.5 uppercase tracking-wider">Additional Notes</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Anything else we should know? (number of bedrooms, stairs, special items...)"
                    rows={3}
                    className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#FF6B35]/50 transition-all duration-200 resize-none"
                  />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="btn-primary justify-center mt-2 text-base"
                >
                  Get My Free Quote
                  <ArrowRight size={16} />
                </motion.button>
                <p className="text-center text-xs text-white/30 mt-1">
                  No commitment. We respond within 30 minutes.
                </p>
              </form>
            </AnimatedSection>
          )}
        </div>
      </section>
    </>
  );
}
