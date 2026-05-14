"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";

const stats = [
  { value: 5000, suffix: "+", label: "Successful Moves", description: "Completed since 2015" },
  { value: 4.9, suffix: "/5", label: "Average Rating", description: "Based on 500+ reviews" },
  { value: 98, suffix: "%", label: "On-Time Arrival", description: "Punctuality guaranteed" },
  { value: 10, suffix: "+", label: "Years Experience", description: "Industry veterans" },
];

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const isDecimal = value % 1 !== 0;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  const display = value % 1 !== 0 ? count.toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <span ref={ref}>
      {display}
      <span className="text-[#FF6B35]">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-[#060B17]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <AnimatedSection key={i} delay={i * 0.1}>
              <div className="glass-card rounded-2xl p-6 text-center group">
                <div
                  className="text-4xl xl:text-5xl font-extrabold mb-2 tabular-nums"
                  style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
                >
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="font-semibold text-white/90 text-sm mb-1">{stat.label}</div>
                <div className="text-xs text-white/40">{stat.description}</div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
