"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Truck, Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const FacebookIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TwitterXIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const footerLinks = {
  Company: [
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Our Services" },
    { href: "/areas", label: "Service Areas" },
    { href: "/testimonials", label: "Testimonials" },
  ],
  Services: [
    { href: "/services#house-moves", label: "House Moves" },
    { href: "/services#office-moves", label: "Office Removals" },
    { href: "/services#packing", label: "Packing Service" },
    { href: "/services#storage", label: "Storage Solutions" },
  ],
  Legal: [
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/terms", label: "Terms & Conditions" },
    { href: "/cookies", label: "Cookie Policy" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#060B17] border-t border-white/5 overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#FF6B35]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#E55A25] flex items-center justify-center shadow-lg shadow-orange-500/30">
                <Truck size={18} className="text-white" strokeWidth={2.5} />
              </div>
              <span
                className="font-bold text-lg tracking-tight"
                style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
              >
                Man With The <span className="text-gradient-orange">Van</span>
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-6">
              The GTA&apos;s most trusted moving company. Professional, reliable,
              and stress-free moves for homes and businesses since 2015.
            </p>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="tel:+14165550123"
                className="flex items-center gap-2.5 text-white/60 hover:text-[#FF6B35] transition-colors"
              >
                <Phone size={14} className="text-[#FF6B35]" />
                (416) 555-0123
              </a>
              <a
                href="mailto:hello@manwiththevan.ca"
                className="flex items-center gap-2.5 text-white/60 hover:text-[#FF6B35] transition-colors"
              >
                <Mail size={14} className="text-[#FF6B35]" />
                hello@manwiththevan.ca
              </a>
              <span className="flex items-center gap-2.5 text-white/60">
                <MapPin size={14} className="text-[#FF6B35]" />
                Toronto &amp; Greater Toronto Area, ON
              </span>
            </div>
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: FacebookIcon, href: "#" },
                { icon: InstagramIcon, href: "#" },
                { icon: TwitterXIcon, href: "#" },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-9 h-9 rounded-lg glass flex items-center justify-center text-white/50 hover:text-white hover:border-[#FF6B35]/40 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4
                className="text-sm font-semibold text-white mb-5 tracking-wider uppercase"
                style={{ fontFamily: "var(--font-plus-jakarta, sans-serif)" }}
              >
                {title}
              </h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors group flex items-center gap-1.5"
                    >
                      <ArrowRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 text-[#FF6B35]"
                      />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Man With The Van. All rights reserved.</p>
          <p>Made with ❤️ in Toronto</p>
        </div>
      </div>
    </footer>
  );
}
