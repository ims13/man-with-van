"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import AnimatedSection from "@/components/ui/AnimatedSection";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Home Owner, North York",
    initials: "SM",
    color: "#FF6B35",
    rating: 5,
    text: "Absolutely incredible service. The team arrived on time, wrapped everything carefully, and had us settled in our new home by 3pm. Would recommend to absolutely everyone in the GTA.",
  },
  {
    name: "James Thornton",
    role: "Operations Director, Tech Startup",
    initials: "JT",
    color: "#4F8EF7",
    rating: 5,
    text: "Moved our entire 40-person office over a weekend with zero downtime. Professional, efficient, and not a single item was damaged. Best commercial movers we've ever used.",
  },
  {
    name: "Priya Sharma",
    role: "First-Time Buyer, Scarborough",
    initials: "PS",
    color: "#10D9A0",
    rating: 5,
    text: "As a first-time mover I was so nervous, but the team made it completely stress-free. They even helped arrange furniture exactly where I wanted it. Truly a 5-star experience.",
  },
  {
    name: "Michael O'Brien",
    role: "Property Investor",
    initials: "MO",
    color: "#A855F7",
    rating: 5,
    text: "Used Man With The Van for three different properties now. Consistent quality every time. Fixed pricing with no surprises is exactly what I need as a landlord. Highly recommended.",
  },
  {
    name: "Emma Davies",
    role: "Student, Etobicoke",
    initials: "ED",
    color: "#EC4899",
    rating: 5,
    text: "Needed a same-day move at short notice and they were there within 2 hours. Affordable, fast, and the guys were super friendly. You won't find better value in Toronto.",
  },
];

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [autoplay]);

  const prev = () => {
    setAutoplay(false);
    setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  };
  const next = () => {
    setAutoplay(false);
    setCurrent((p) => (p + 1) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section className="relative py-24 overflow-hidden bg-[#060B17]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#FF6B35]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-6">
        <AnimatedSection className="text-center mb-14">
          <span className="section-label mb-4 inline-flex">Testimonials</span>
          <h2
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            What Our Customers{" "}
            <span className="text-gradient-orange">Are Saying</span>
          </h2>
          <p className="text-white/50">
            Don&apos;t take our word for it — hear from the people we&apos;ve helped.
          </p>
        </AnimatedSection>

        {/* Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card rounded-3xl p-8 md:p-12 text-center"
            >
              <Quote
                size={40}
                className="mx-auto mb-6 opacity-20"
                style={{ color: t.color }}
              />
              <p className="text-xl md:text-2xl text-white/85 leading-relaxed font-medium mb-8 max-w-2xl mx-auto">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-center gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#FF6B35] text-[#FF6B35]" />
                ))}
              </div>
              <div className="flex items-center justify-center gap-3">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white text-sm">{t.name}</div>
                  <div className="text-xs text-white/40">{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-xl glass flex items-center justify-center text-white/60 hover:text-white hover:border-[#FF6B35]/40 transition-all duration-200"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setAutoplay(false); setCurrent(i); }}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === current ? 24 : 8,
                    height: 8,
                    background: i === current ? "#FF6B35" : "rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-11 h-11 rounded-xl glass flex items-center justify-center text-white/60 hover:text-white hover:border-[#FF6B35]/40 transition-all duration-200"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
