"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const faqs = [
  {
    q: "How far in advance should I book?",
    a: "We recommend booking at least 1–2 weeks ahead for weekend moves, and 48–72 hours for weekday moves. That said, we often accommodate same-day bookings — just give us a call to check availability.",
  },
  {
    q: "Do you provide packing materials?",
    a: "Yes! We supply all the boxes, bubble wrap, packing paper, and specialist materials needed. You can also purchase packing materials separately if you prefer to pack yourself.",
  },
  {
    q: "Are my belongings insured during the move?",
    a: "Absolutely. Every move is covered by our comprehensive $75,000 goods-in-transit insurance policy. Additional coverage can be arranged for high-value items on request.",
  },
  {
    q: "What if my move takes longer than estimated?",
    a: "Our quotes include a time buffer. If the move genuinely runs over due to unforeseen circumstances, we charge a fair hourly rate — always agreed upfront and never a surprise.",
  },
  {
    q: "Can you move items into storage?",
    a: "Yes. We have partnerships with several secure storage facilities across the GTA. We can move your items directly to storage and return them when you're ready.",
  },
  {
    q: "Do you operate on weekends and statutory holidays?",
    a: "Yes! We operate 7 days a week, including statutory holidays. Weekend and statutory holiday rates apply, which will be reflected in your quote.",
  },
  {
    q: "What areas do you cover?",
    a: "We cover all of the Greater Toronto Area and surrounding Ontario regions. We also offer long-distance and Canada-wide moves — contact us for a tailored quote.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-24 overflow-hidden bg-[#060B17]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#FF6B35]/4 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />

      <div className="relative max-w-3xl mx-auto px-6">
        <AnimatedSection className="text-center mb-14">
          <span className="section-label mb-4 inline-flex">FAQ</span>
          <h2
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            Questions?{" "}
            <span className="text-gradient-orange">We Have Answers.</span>
          </h2>
          <p className="text-white/50">
            Everything you need to know about booking your move with us.
          </p>
        </AnimatedSection>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <AnimatedSection key={i} delay={i * 0.06}>
              <div
                className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${
                  open === i ? "border-[#FF6B35]/25" : ""
                }`}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span
                    className="font-semibold text-white/90 text-sm sm:text-base"
                    style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
                  >
                    {faq.q}
                  </span>
                  <div
                    className={`flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      open === i
                        ? "bg-[#FF6B35] text-white"
                        : "bg-white/5 text-white/50"
                    }`}
                  >
                    {open === i ? <Minus size={14} /> : <Plus size={14} />}
                  </div>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="px-6 pb-5 text-white/55 text-sm leading-relaxed border-t border-white/5 pt-4">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
