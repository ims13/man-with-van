"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone, Mail, MapPin, Clock, CheckCircle2, ArrowRight,
} from "lucide-react";

const FacebookIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterXIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);
import AnimatedSection from "@/components/ui/AnimatedSection";

const contactMethods = [
  {
    icon: Phone,
    title: "Phone",
    detail: "(416) 555-0123",
    sub: "Mon–Sun, 7am–9pm",
    color: "#FF6B35",
    href: "tel:+14165550123",
  },
  {
    icon: Mail,
    title: "Email",
    detail: "hello@manwiththevan.ca",
    sub: "We reply within 2 hours",
    color: "#4F8EF7",
    href: "mailto:hello@manwiththevan.ca",
  },
  {
    icon: MapPin,
    title: "Location",
    detail: "Toronto, ON",
    sub: "Serving Greater Toronto Area",
    color: "#10D9A0",
    href: "#",
  },
  {
    icon: Clock,
    title: "Hours",
    detail: "7am – 9pm Daily",
    sub: "Including statutory holidays",
    color: "#A855F7",
    href: "#",
  },
];

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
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
            <span className="section-label">Get In Touch</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6"
            style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
          >
            We&apos;d Love to{" "}
            <span className="text-gradient-orange">Hear From You</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className="text-xl text-white/55 max-w-2xl mx-auto">
            Questions, quotes, or just want to say hello — we&apos;re here for you 7 days a week.
          </motion.p>
        </div>
      </section>

      {/* Contact methods */}
      <section className="py-12 bg-[#060B17]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactMethods.map((m, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <motion.a
                  href={m.href}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="glass-card rounded-2xl p-6 block group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-colors duration-300"
                    style={{ background: `${m.color}18` }}
                  >
                    <m.icon size={20} style={{ color: m.color }} />
                  </div>
                  <div className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-1">{m.title}</div>
                  <div className="font-bold text-white text-sm mb-1 group-hover:text-[#FF6B35] transition-colors">{m.detail}</div>
                  <div className="text-xs text-white/40">{m.sub}</div>
                </motion.a>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Form + info */}
      <section className="py-16 bg-[#0A0F1E]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <AnimatedSection direction="right">
              <h2 className="text-3xl font-extrabold mb-2" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>
                Send a <span className="text-gradient-orange">Message</span>
              </h2>
              <p className="text-white/50 mb-7">We reply within 2 hours during operating hours.</p>

              {submitted ? (
                <div className="glass-card rounded-3xl p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#FF6B35]/15 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 size={32} className="text-[#FF6B35]" />
                  </div>
                  <h3 className="text-2xl font-extrabold mb-3" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>Message Sent!</h3>
                  <p className="text-white/55">We&apos;ll get back to you within 2 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-7 flex flex-col gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { label: "Your Name", name: "name", type: "text", placeholder: "John Smith" },
                      { label: "Email Address", name: "email", type: "email", placeholder: "john@example.com" },
                    ].map((f) => (
                      <div key={f.name}>
                        <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">{f.label}</label>
                        <input
                          type={f.type}
                          name={f.name}
                          placeholder={f.placeholder}
                          value={form[f.name as keyof typeof form]}
                          onChange={handleChange}
                          required
                          className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#FF6B35]/50 focus:bg-[#FF6B35]/3 transition-all"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">Phone (optional)</label>
                    <input
                      type="tel" name="phone" placeholder="(416) 555-0000"
                      value={form.phone} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#FF6B35]/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">Subject</label>
                    <select
                      name="subject" value={form.subject} onChange={handleChange}
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FF6B35]/50 transition-all appearance-none"
                    >
                      <option value="" className="bg-[#0A0F1E]">Select a subject</option>
                      <option value="quote" className="bg-[#0A0F1E]">Request a Quote</option>
                      <option value="booking" className="bg-[#0A0F1E]">Existing Booking</option>
                      <option value="complaint" className="bg-[#0A0F1E]">Complaint</option>
                      <option value="other" className="bg-[#0A0F1E]">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/50 mb-1.5 uppercase tracking-wider">Message</label>
                    <textarea
                      name="message" value={form.message} onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      rows={5} required
                      className="w-full bg-white/5 border border-white/8 rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 focus:outline-none focus:border-[#FF6B35]/50 transition-all resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}
                    className="btn-primary justify-center"
                  >
                    Send Message <ArrowRight size={16} />
                  </motion.button>
                </form>
              )}
            </AnimatedSection>

            {/* Info panel */}
            <AnimatedSection direction="left" delay={0.15}>
              <div className="flex flex-col gap-5">
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="font-bold mb-4" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>Operating Hours</h3>
                  <div className="flex flex-col gap-2">
                    {[
                      ["Monday – Friday", "7:00am – 9:00pm"],
                      ["Saturday", "7:00am – 8:00pm"],
                      ["Sunday", "8:00am – 7:00pm"],
                      ["Statutory Holidays", "8:00am – 6:00pm"],
                    ].map(([day, hrs]) => (
                      <div key={day} className="flex justify-between text-sm">
                        <span className="text-white/55">{day}</span>
                        <span className="text-white font-medium">{hrs}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card rounded-2xl p-6">
                  <h3 className="font-bold mb-4" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>Emergency Contact</h3>
                  <p className="text-white/55 text-sm mb-4">
                    For urgent matters outside business hours, please use our emergency line.
                  </p>
                  <a href="tel:+14165550124" className="flex items-center gap-2 text-[#FF6B35] font-semibold hover:underline">
                    <Phone size={15} />
                    (416) 555-0124 (24hr)
                  </a>
                </div>

                <div className="glass-card rounded-2xl p-6">
                  <h3 className="font-bold mb-4" style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}>Follow Us</h3>
                  <div className="flex gap-3">
                    {[
                      { icon: FacebookIcon, href: "#", label: "Facebook" },
                      { icon: InstagramIcon, href: "#", label: "Instagram" },
                      { icon: TwitterXIcon, href: "#", label: "Twitter" },
                    ].map(({ icon: Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white/50 hover:text-[#FF6B35] hover:border-[#FF6B35]/30 transition-all duration-200"
                        aria-label={label}
                      >
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
