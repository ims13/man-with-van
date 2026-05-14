"use client";

import { motion } from "framer-motion";
import { Heart, Award, Users, Leaf, ArrowRight } from "lucide-react";
import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import CTABanner from "@/components/home/CTABanner";

const values = [
  { icon: Heart, title: "Customer First", description: "Every decision we make starts with a simple question: is this best for our customer?" },
  { icon: Award, title: "Excellence", description: "We don't settle for good. Our standard is exceptional, on every single move." },
  { icon: Users, title: "Team Spirit", description: "Our crew isn't just colleagues — they're a family who take pride in their work." },
  { icon: Leaf, title: "Sustainability", description: "We're committed to reducing our carbon footprint with newer, cleaner vehicles." },
];

const team = [
  { name: "Daniel Cooper", role: "Founder & CEO", initials: "DC", color: "#FF6B35", bio: "Started Man With The Van with one van and a commitment to doing things right. 10 years later, the commitment hasn't changed." },
  { name: "Jade Williams", role: "Operations Manager", initials: "JW", color: "#4F8EF7", bio: "Jade ensures every move runs like clockwork. She's the reason our 98% on-time rate is possible." },
  { name: "Marcus Osei", role: "Head of Logistics", initials: "MO", color: "#10D9A0", bio: "Marcus plans every route and resource allocation. Nothing is left to chance on his watch." },
  { name: "Sophie Chen", role: "Customer Experience Lead", initials: "SC", color: "#A855F7", bio: "Sophie makes sure every customer interaction is warm, helpful, and professional." },
];

const milestones = [
  { year: "2015", event: "Founded with a single van in East Toronto" },
  { year: "2017", event: "Expanded to a fleet of 8 vehicles" },
  { year: "2019", event: "Launched commercial removal services" },
  { year: "2021", event: "Reached 2,000 completed moves milestone" },
  { year: "2023", event: "Named Best Moving Company — Toronto SME Awards" },
  { year: "2025", event: "5,000+ happy customers and growing" },
];

export default function AboutClient() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[55vh] flex items-center pt-24 pb-16 overflow-hidden bg-[#0A0F1E]">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#FF6B35]/7 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-5">
            <span className="section-label">Our Story</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight mb-6"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            Built on Trust,{" "}
            <span className="text-gradient-orange">Driven by Care</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25 }}
            className="text-xl text-white/55 max-w-2xl mx-auto">
            From a single van to the GTA&apos;s most trusted moving service — this is our story.
          </motion.p>
        </div>
      </section>

      {/* Mission */}
      <section className="relative py-20 bg-[#060B17]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="right">
              <span className="section-label mb-5 inline-flex">Our Mission</span>
              <h2 className="text-4xl font-extrabold tracking-tight mb-6" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>
                Moving Day Should Be{" "}
                <span className="text-gradient-orange">A Happy Day</span>
              </h2>
              <p className="text-white/55 text-lg leading-relaxed mb-6">
                We started Man With The Van because we believed moving didn&apos;t have to be stressful.
                With the right team, the right equipment, and the right attitude, it could actually be
                a positive, even exciting, experience.
              </p>
              <p className="text-white/55 text-lg leading-relaxed mb-8">
                Ten years and 5,000 moves later, we&apos;re still guided by that same belief. Every crew
                member we hire, every van we add to our fleet, every process we refine — it&apos;s all in
                service of one goal: making your moving day the best it can be.
              </p>
              <Link href="/pricing" className="btn-primary">
                Book Your Move <ArrowRight size={16} />
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="left" delay={0.15}>
              <div className="grid sm:grid-cols-2 gap-4">
                {values.map((v, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.03 }} className="glass-card rounded-2xl p-5">
                    <div className="w-10 h-10 rounded-xl bg-[#FF6B35]/12 flex items-center justify-center mb-4">
                      <v.icon size={18} className="text-[#FF6B35]" />
                    </div>
                    <h3 className="font-bold text-sm mb-2" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>{v.title}</h3>
                    <p className="text-white/45 text-xs leading-relaxed">{v.description}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="relative py-20 bg-[#0A0F1E]">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative max-w-3xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <span className="section-label mb-4 inline-flex">Our Journey</span>
            <h2 className="text-4xl font-extrabold tracking-tight" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>
              A Decade of <span className="text-gradient-orange">Growth</span>
            </h2>
          </AnimatedSection>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#FF6B35]/40 via-[#FF6B35]/20 to-transparent" />
            <div className="flex flex-col gap-8">
              {milestones.map((m, i) => (
                <AnimatedSection key={i} delay={i * 0.1} direction="right">
                  <div className="flex gap-6 pl-14 relative">
                    <div className="absolute left-3.5 top-1 w-5 h-5 rounded-full border-2 border-[#FF6B35] bg-[#0A0F1E] flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[#FF6B35]" />
                    </div>
                    <div className="glass-card rounded-xl px-5 py-4 flex-1">
                      <span className="text-[#FF6B35] font-bold text-sm">{m.year}</span>
                      <p className="text-white/70 text-sm mt-1">{m.event}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-20 bg-[#060B17]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-14">
            <span className="section-label mb-4 inline-flex">The Team</span>
            <h2 className="text-4xl font-extrabold tracking-tight" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>
              The People Behind <span className="text-gradient-orange">Every Move</span>
            </h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {team.map((member, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <motion.div whileHover={{ y: -6 }} className="glass-card rounded-2xl p-6 text-center">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-xl mx-auto mb-4"
                    style={{ background: `${member.color}25`, border: `1px solid ${member.color}30`, color: member.color }}>
                    {member.initials}
                  </div>
                  <h3 className="font-bold mb-1" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>{member.name}</h3>
                  <p className="text-[#FF6B35] text-xs font-medium mb-3">{member.role}</p>
                  <p className="text-white/45 text-xs leading-relaxed">{member.bio}</p>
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
