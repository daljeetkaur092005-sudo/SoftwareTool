
import React from "react";
import {
  ShieldCheck,
  ArrowUpRight,
  BrainCircuit,
  LockKeyhole,
  Globe,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About NOIR", href: "#about" },
    { name: "Security Tools", href: "#tools" },
    { name: "AI Technology", href: "#ai-technology" },
  ];

  return (
    <footer className="relative z-10 overflow-hidden border-t border-[#24547B]/50 bg-[#031225] px-5 py-14 sm:px-8 lg:px-12">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#087DFF]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-[#27BFFF]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1280px]">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_1fr]">

          {/* BRAND */}
          <div>
            <a href="#home" className="group inline-flex items-center gap-3">

              <motion.div
                whileHover={{ rotate: 8, scale: 1.06 }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#4BCBFF]/35 bg-[#0B3456]/70 text-[#62D5FF] shadow-[0_0_25px_rgba(54,183,255,0.12)] backdrop-blur-xl"
              >
                <ShieldCheck size={27} />
              </motion.div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-[0.15em] text-white">
                  NOIR<span className="text-[#51CAFF]">.</span>
                </h2>

                <p className="mt-0.5 text-[9px] font-semibold tracking-[0.3em] text-slate-400">
                  SECURITY LAB
                </p>
              </div>
            </a>

            <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
              Explore digital security through intelligent tools,
              artificial intelligence and developer-focused
              technology experiences.
            </p>

            <div className="mt-6 flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_#34D399]" />
              <span className="text-[10px] font-medium tracking-wide text-slate-400">
                Exploring a smarter digital world
              </span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#59D0FF]">
              <span className="h-px w-5 bg-[#59D0FF]" />
              QUICK LINKS
            </h3>

            <div className="grid grid-cols-2 gap-x-5 gap-y-5">
              {quickLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group flex w-fit items-center gap-2 text-xs font-medium text-slate-400 transition-all duration-300 hover:translate-x-1 hover:text-[#65D5FF]"
                >
                  {link.name}

                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* SECURITY NOTE */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#59D0FF]">
              <span className="h-px w-5 bg-[#59D0FF]" />
              SECURITY FIRST
            </h3>

            <div className="group relative overflow-hidden rounded-2xl border border-[#28618A]/65 bg-[#0A2543]/65 p-5 shadow-[0_15px_40px_rgba(0,0,0,0.15)] backdrop-blur-2xl transition duration-300 hover:border-[#4BCBFF]/60">

              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#087DFF]/15 blur-3xl transition group-hover:bg-[#087DFF]/30" />

              <div className="relative">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#45BFFF]/30 bg-[#0D3A60] text-[#61D5FF]">
                    <ShieldCheck size={21} />
                  </div>

                  <span className="text-sm font-bold text-white">
                    Responsible Security
                  </span>
                </div>

                <p className="text-xs leading-6 text-slate-400">
                  Always obtain proper permission before testing
                  websites, applications or digital systems.
                </p>

                <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold text-[#65D5FF]">
                  <LockKeyhole size={13} />
                  Ethical Testing Matters
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* TECHNOLOGY STRIP */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 rounded-2xl border border-[#24547B]/50 bg-[#08213B]/60 px-5 py-5 backdrop-blur-xl sm:justify-between">

          <div className="flex items-center gap-2 text-[10px] font-bold tracking-wider text-slate-400">
            <Sparkles size={15} className="text-[#5BCFFF]" />
            BUILT AROUND TECHNOLOGY
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">

            <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400">
              <BrainCircuit size={16} className="text-[#59D0FF]" />
              AI
            </div>

            <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400">
              <ShieldCheck size={16} className="text-[#59D0FF]" />
              Security
            </div>

            <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400">
              <Globe size={16} className="text-[#59D0FF]" />
              Digital Innovation
            </div>

          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-8 flex flex-col gap-5 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-center text-[10px] text-slate-500 sm:text-left">
            © {new Date().getFullYear()} NOIR Security Lab. All rights reserved.
          </p>

          <a
            href="#home"
            className="group inline-flex items-center justify-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-[#61D5FF]"
          >
            Back to top

            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#28618A] bg-[#0A2946] transition-all group-hover:-translate-y-1 group-hover:border-[#54CCFF] group-hover:bg-[#0D4772]">
              <ArrowUpRight size={14} />
            </span>
          </a>

        </div>

      </div>
    </footer>
  );
}
