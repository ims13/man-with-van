"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ArrowRight, Star, Shield, Clock, Phone } from "lucide-react";

function VanSVG() {
  return (
    <svg viewBox="0 0 480 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Van body */}
      <motion.rect
        x="40" y="80" width="320" height="90" rx="12"
        fill="url(#bodyGrad)"
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Cab */}
      <motion.path
        d="M240 80 L290 40 L360 40 L380 80 Z"
        fill="url(#cabGrad)"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      />
      {/* Windows */}
      <motion.rect x="255" y="48" width="55" height="28" rx="4" fill="rgba(150,220,255,0.6)"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} />
      <motion.rect x="318" y="48" width="45" height="28" rx="4" fill="rgba(150,220,255,0.6)"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }} />
      {/* Cargo door lines */}
      <motion.line x1="180" y1="82" x2="180" y2="168" stroke="rgba(255,255,255,0.15)" strokeWidth="2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} />
      <motion.line x1="120" y1="82" x2="120" y2="168" stroke="rgba(255,255,255,0.15)" strokeWidth="2"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }} />
      {/* Logo on van */}
      <motion.text x="100" y="135" fontFamily="sans-serif" fontSize="14" fontWeight="700"
        fill="rgba(255,255,255,0.7)" textAnchor="middle"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.0 }}>
        MAN WITH
      </motion.text>
      <motion.text x="100" y="153" fontFamily="sans-serif" fontSize="14" fontWeight="700"
        fill="#FF6B35" textAnchor="middle"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.05 }}>
        THE VAN
      </motion.text>
      {/* Headlight */}
      <motion.ellipse cx="385" cy="130" rx="12" ry="10" fill="#FFE066" opacity="0.9"
        initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.8, 1] }} transition={{ delay: 1.1, duration: 0.4 }} />
      <motion.path d="M397 125 L430 110 L435 120 L397 135 Z" fill="rgba(255,230,100,0.15)"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} />
      {/* Wheels */}
      {[100, 320].map((cx, i) => (
        <motion.g key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + i * 0.1, type: "spring", stiffness: 200 }}>
          <circle cx={cx} cy="175" r="22" fill="#1A2035" />
          <circle cx={cx} cy="175" r="15" fill="#252D40" />
          <circle cx={cx} cy="175" r="8" fill="#FF6B35" />
          <circle cx={cx} cy="175" r="3" fill="#fff" />
        </motion.g>
      ))}
      {/* Ground shadow */}
      <motion.ellipse cx="200" cy="202" rx="165" ry="8" fill="rgba(255,107,53,0.12)"
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.9, duration: 0.5 }} />
      {/* Exhaust puffs */}
      {[0, 1, 2].map((i) => (
        <motion.circle key={i} cx={28 + i * 12} cy={150 - i * 8} r={6 + i * 3}
          fill="rgba(255,255,255,0.04)"
          animate={{ opacity: [0.5, 0], x: [-10, -30], y: [0, -20] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.4 }} />
      ))}
      <defs>
        <linearGradient id="bodyGrad" x1="40" y1="80" x2="360" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E2D4A" />
          <stop offset="1" stopColor="#0D1929" />
        </linearGradient>
        <linearGradient id="cabGrad" x1="240" y1="40" x2="380" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#253450" />
          <stop offset="1" stopColor="#1A2740" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const badges = [
  { icon: Star, text: "4.9/5 Rating", sub: "500+ Reviews" },
  { icon: Shield, text: "Fully Insured", sub: "$75k Coverage" },
  { icon: Clock, text: "Same-Day", sub: "Available Now" },
];

export default function Hero() {
  const vanRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!vanRef.current) return;
    const tl = gsap.timeline({ delay: 1 });
    tl.to(vanRef.current, {
      x: 18,
      duration: 2.5,
      ease: "power1.inOut",
      yoyo: true,
      repeat: -1,
    });
    tl.to(vanRef.current, {
      y: -6,
      duration: 1.2,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
    }, 0);
    if (glowRef.current) {
      gsap.to(glowRef.current, {
        scale: 1.15,
        opacity: 0.6,
        duration: 2.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }
    return () => { tl.kill(); };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0F1E]">
      {/* Background layers */}
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] bg-[#FF6B35]/6 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5"
            >
              <span className="section-label">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B35] animate-pulse inline-block" />
                Toronto&apos;s #1 Moving Service
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6"
              style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
            >
              Moving Made{" "}
              <span className="text-gradient">
                Fast, Easy
              </span>
              <br />
              &amp; Stress-Free
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-lg text-white/60 leading-relaxed max-w-lg mb-8"
            >
              Professional house removals, office relocations, and man &amp; van
              services across the GTA and beyond. Trusted by over{" "}
              <span className="text-white/90 font-semibold">5,000+ customers</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <Link href="/pricing" className="btn-primary text-base">
                Get a Free Quote
                <ArrowRight size={16} />
              </Link>
              <a href="tel:+14165550123" className="btn-secondary text-base">
                <Phone size={16} />
                Call Now
              </a>
            </motion.div>

            {/* Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap gap-3"
            >
              {badges.map(({ icon: Icon, text, sub }, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.04 }}
                  className="flex items-center gap-2.5 px-4 py-2.5 glass-card rounded-xl"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#FF6B35]/15 flex items-center justify-center">
                    <Icon size={14} className="text-[#FF6B35]" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-white">{text}</div>
                    <div className="text-[10px] text-white/40">{sub}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Van illustration */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            {/* Glow */}
            <div
              ref={glowRef}
              className="absolute w-[420px] h-[280px] bg-[#FF6B35]/12 rounded-full blur-3xl"
            />
            {/* Van */}
            <div ref={vanRef} className="relative w-full max-w-md">
              <VanSVG />
            </div>

            {/* Floating stat cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
              className="absolute top-0 right-0 glass-card rounded-2xl p-4 text-center"
              style={{ minWidth: 100 }}
            >
              <div className="text-2xl font-extrabold text-[#FF6B35]" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>5K+</div>
              <div className="text-xs text-white/50 mt-0.5">Happy Moves</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4, duration: 0.5, type: "spring" }}
              className="absolute bottom-4 left-0 glass-card rounded-2xl p-4 text-center"
              style={{ minWidth: 110 }}
            >
              <div className="flex items-center justify-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} className="fill-[#FF6B35] text-[#FF6B35]" />
                ))}
              </div>
              <div className="text-xs font-bold text-white">4.9 / 5.0</div>
              <div className="text-[10px] text-white/40">500+ Reviews</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 text-xs"
        >
          <span className="tracking-widest uppercase text-[10px]">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-white/30 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
