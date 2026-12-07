
import React, { useState } from "react";
import { NavLink } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShieldCheck,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";
import info from "/src/assets/info.png"
const navLinks = [
  { label: "Home", to: "/" },
  { label: "Tools", to: "/tools" },
  { label: "About", to: "/about" },
  { label: "Features", to: "/features" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const linkStyle = ({ isActive }) =>
    `relative text-sm font-medium transition-colors duration-300 ${
      isActive
        ? "text-[#62D5FF]"
        : "text-slate-300 hover:text-[#62D5FF]"
    }`;

  return (
    <motion.nav
      initial={{ y: -70, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="fixed left-0 top-0 z-50 w-full border-b border-[#3284B8]/20 bg-[#031225]/85 shadow-[0_5px_30px_rgba(0,0,0,0.15)] backdrop-blur-2xl"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-1/3 h-32 w-64 rounded-full bg-[#087DFF]/10 blur-[70px]" />
      </div>

      <div className="relative mx-auto flex max-w-[1280px] items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">

        {/* LOGO */}
      {/* LOGO */}
<NavLink
  to="/"
  onClick={() => setIsOpen(false)}
  className="group flex shrink-0 items-center gap-3"
>
  <motion.div
    whileHover={{ scale: 1.06 }}
    transition={{ type: "spring", stiffness: 300 }}
    className="flex h-11 w-11 shrink-0 items-center justify-center"
  >
    <img
      src={info}
      alt="NOIR Security Lab Logo"
      className="h-full w-full object-contain"
    />
  </motion.div>

  <div>
    <h1 className="text-xl font-extrabold tracking-[0.15em] text-white">
      INFO TECH <span className="text-[#56CEFF]">FLY</span>
    </h1>

    <p className="mt-0.5 text-[9px] font-semibold tracking-[0.25em] text-slate-400">
      SECURITY LAB
    </p>
  </div>
</NavLink>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkStyle}
            >
              {({ isActive }) => (
                <span className="relative block py-2">
                  {link.label}

                  {isActive && (
                    <motion.span
                      layoutId="navbar-active"
                      className="absolute -bottom-1 left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-[#24AFFF] to-[#70E0FF] shadow-[0_0_10px_rgba(66,195,255,0.8)]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        {/* DESKTOP CTA */}
        <NavLink
          to="/tools"
          className="group hidden items-center gap-2 rounded-full border border-[#42BFFF]/50 bg-[#0C3556]/50 px-5 py-2.5 text-sm font-semibold text-[#6BD7FF] shadow-[0_0_20px_rgba(39,164,255,0.08)] backdrop-blur-xl transition-all duration-300 hover:border-[#65D6FF] hover:bg-[#12608E] hover:text-white hover:shadow-[0_0_25px_rgba(39,164,255,0.2)] md:flex"
        >
          <Sparkles size={15} />
          Get Started

          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </NavLink>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#328FC5]/30 bg-[#0B2A46]/70 text-[#65D6FF] transition-colors hover:bg-[#10436B] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOpen ? "close" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {isOpen ? <X size={23} /> : <Menu size={23} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#3284B8]/20 bg-[#04172B]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-2 px-5 py-5 sm:px-8">

              {navLinks.map((link, index) => (
                <motion.div
                  key={link.to}
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl border px-4 py-3.5 text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? "border-[#36B9F5]/30 bg-[#0D385A]/80 text-[#67D7FF]"
                          : "border-transparent text-slate-300 hover:border-[#328FC5]/20 hover:bg-[#0B2B48] hover:text-[#67D7FF]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {link.label}

                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#5DD5FF] shadow-[0_0_10px_#5DD5FF]" />
                        )}
                      </>
                    )}
                  </NavLink>
                </motion.div>
              ))}

              <NavLink
                to="/tools"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#4BC8FF]/40 bg-gradient-to-r from-[#087DCC] to-[#1267A8] px-5 py-3.5 text-sm font-bold text-white shadow-[0_5px_20px_rgba(0,135,255,0.15)] transition-all hover:brightness-110"
              >
                <Sparkles size={16} />
                Get Started
                <ArrowUpRight size={16} />
              </NavLink>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
