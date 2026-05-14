"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CTABanner from "@/components/home/CTABanner";

const allTestimonials = [
  { name: "Sarah Mitchell", role: "Home Owner, North York", initials: "SM", color: "#FF6B35", rating: 5, service: "House Move", text: "Absolutely incredible service. The team arrived on time, wrapped everything carefully, and had us settled in our new home by 3pm. Not a single item was damaged. Would recommend to absolutely everyone in the GTA." },
  { name: "James Thornton", role: "Operations Director", initials: "JT", color: "#4F8EF7", rating: 5, service: "Office Move", text: "Moved our entire 40-person office over a weekend with zero downtime. Professional, efficient, and not a single item was damaged. Best commercial movers we've ever used. Already booked them for our next expansion." },
  { name: "Priya Sharma", role: "First-Time Buyer, Scarborough", initials: "PS", color: "#10D9A0", rating: 5, service: "House Move", text: "As a first-time mover I was so nervous, but the team made it completely stress-free. They even helped arrange furniture exactly where I wanted it. The packing service was worth every penny." },
  { name: "Michael O'Brien", role: "Property Investor", initials: "MO", color: "#A855F7", rating: 5, service: "Multiple Moves", text: "Used Man With The Van for three different properties now. Consistent quality every time. Fixed pricing with no surprises is exactly what I need as a landlord. The team is always punctual and professional." },
  { name: "Emma Davies", role: "Student, Etobicoke", initials: "ED", color: "#EC4899", rating: 5, service: "Man & Van", text: "Needed a same-day move at short notice and they were there within 2 hours. Affordable, fast, and the guys were super friendly. You won't find better value in Toronto, full stop." },
  { name: "Tom Blackwood", role: "Restaurant Owner", initials: "TB", color: "#F59E0B", rating: 5, service: "Specialist Move", text: "Had to move a large commercial fridge and professional kitchen equipment. They handled it with incredible care using specialist equipment. Zero damage, zero stress. Remarkable professionalism." },
  { name: "Aisha Patel", role: "Doctor, Mississauga", initials: "AP", color: "#FF6B35", rating: 5, service: "House Move", text: "With my busy NHS schedule I needed a team I could trust to handle everything. They packed the whole flat while I was at work and had everything in the new place perfectly arranged when I got home." },
  { name: "George Hamilton", role: "Retiree, Richmond Hill", initials: "GH", color: "#4F8EF7", rating: 5, service: "House Move", text: "We've moved many times over the years, but this was by far the smoothest. The young men who moved us were polite, careful, and incredibly hardworking. A genuine pleasure to have in our home." },
  { name: "Zara Thompson", role: "Interior Designer", initials: "ZT", color: "#10D9A0", rating: 5, service: "Specialist Move", text: "I regularly move valuable antiques and artwork for clients. Man With The Van handles them with the kind of delicacy and expertise that most movers simply don't have. They are my go-to for every project." },
];

const ratingStats = [
  { label: "5 Stars", count: 462, pct: 92 },
  { label: "4 Stars", count: 34, pct: 7 },
  { label: "3 Stars", count: 4, pct: 1 },
  { label: "2 Stars", count: 0, pct: 0 },
  { label: "1 Star", count: 0, pct: 0 },
];

export default function TestimonialsClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-[#0A0F1E]">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#FF6B35]/7 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5">
            <span className="section-label">Real Reviews</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            5,000+ Customers.{" "}
            <span className="text-gradient-orange">5,000+ Stories.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="text-xl text-white/55 max-w-2xl mx-auto">
            Don&apos;t take our word for it. Read what real customers say about their experience.
          </motion.p>
        </div>
      </section>

      {/* Rating summary */}
      <section className="py-12 bg-[#060B17]">
        <div className="max-w-4xl mx-auto px-6">
          <AnimatedSection>
            <div className="glass-card rounded-3xl p-8 flex flex-col md:flex-row gap-10 items-center">
              <div className="text-center flex-shrink-0">
                <div className="text-7xl font-extrabold text-[#FF6B35]" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>4.9</div>
                <div className="flex justify-center gap-1 my-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-[#FF6B35] text-[#FF6B35]" />
                  ))}
                </div>
                <div className="text-white/40 text-sm">Based on 500+ reviews</div>
              </div>
              <div className="flex-1 w-full">
                {ratingStats.map((r) => (
                  <div key={r.label} className="flex items-center gap-3 mb-3">
                    <span className="text-xs text-white/50 w-12 text-right flex-shrink-0">{r.label}</span>
                    <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${r.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A]"
                      />
                    </div>
                    <span className="text-xs text-white/40 w-8 flex-shrink-0">{r.count}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials grid */}
      <section className="py-16 bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
            {allTestimonials.map((t, i) => (
              <AnimatedSection key={i} delay={(i % 3) * 0.1} className="break-inside-avoid mb-5 block">
                <motion.div whileHover={{ y: -4 }} className="glass-card rounded-2xl p-6">
                  <Quote size={24} className="mb-4 opacity-25" style={{ color: t.color }} />
                  <p className="text-white/70 text-sm leading-relaxed mb-5">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(t.rating)].map((_, si) => (
                      <Star key={si} size={12} className="fill-[#FF6B35] text-[#FF6B35]" />
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
                      style={{ background: `${t.color}30`, color: t.color }}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{t.name}</div>
                      <div className="text-xs text-white/40">{t.role}</div>
                    </div>
                    <div className="ml-auto">
                      <span className="text-[10px] font-semibold px-2 py-1 rounded-full" style={{ background: `${t.color}15`, color: t.color }}>
                        {t.service}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
