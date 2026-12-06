
import React from "react";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/[0.07] bg-[#110E13] px-5 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 md:grid-cols-3 md:items-center">

          {/* BRAND */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6B36A]/25 bg-[#D6B36A]/10">
                <ShieldCheck size={25} className="text-[#D6B36A]" />
              </div>

              <div>
                <h2 className="text-xl font-bold tracking-[0.18em] text-[#F4EBDD]">
                  NOIR<span className="text-[#D6B36A]">.</span>
                </h2>
                <p className="text-[9px] tracking-[0.3em] text-[#A99BA2]">
                  SECURITY LAB
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-[#8F8189]">
              Explore digital security through intelligent tools,
              practical insights and developer-focused learning.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#D6B36A]">
              QUICK LINKS
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              {[
                { name: "Home", href: "#home" },
                { name: "About", href: "#about" },
                { name: "Security Tools", href: "#tools" },
                { name: "AI Intelligence", href: "#ai-intelligence" },
                { name: "Features", href: "#features" },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="group flex w-fit items-center gap-2 text-sm text-[#A99BA2] transition-colors hover:text-[#D6B36A]"
                >
                  {link.name}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* SECURITY NOTE */}
          <div>
            <h3 className="mb-5 text-xs font-semibold tracking-[0.2em] text-[#D6B36A]">
              SECURITY FIRST
            </h3>

            <div className="rounded-2xl border border-[#D6B36A]/15 bg-[#201820] p-5">
              <div className="mb-3 flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#D6B36A]" />
                <span className="text-sm font-medium text-[#F4EBDD]">
                  Responsible Security
                </span>
              </div>

              <p className="text-xs leading-6 text-[#A99BA2]">
                Always obtain proper permission before testing
                websites, applications or digital systems.
              </p>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#84777E]">
            © {new Date().getFullYear()} NOIR Security Lab. All rights reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs text-[#A99BA2] transition-colors hover:text-[#D6B36A]"
          >
            Back to top
            <ArrowUpRight size={14} />
          </a>
        </div>

      </div>
    </footer>
  );
}
