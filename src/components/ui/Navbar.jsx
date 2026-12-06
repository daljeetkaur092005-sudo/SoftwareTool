
import React, { useState } from "react";
import { NavLink } from "react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShieldCheck,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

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
        ? "text-[#D6A84F]"
        : "text-gray-400 hover:text-[#D6A84F]"
    }`;

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 z-50 w-full border-b border-[#D6A84F]/15 bg-[#10090D]/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Logo */}
        <NavLink
          to="/"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6A84F]/30 bg-[#D6A84F]/10">
            <ShieldCheck className="h-6 w-6 text-[#D6A84F]" />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-[0.18em] text-white">
              NOIR
            </h1>
            <p className="text-[9px] tracking-[0.25em] text-[#D6A84F]">
              SECURITY LAB
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={linkStyle}
            >
              {({ isActive }) => (
                <>
                  {link.label}

                  {isActive && (
                    <motion.span
                      layoutId="navbar-active"
                      className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-[#D6A84F]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Desktop CTA */}
        <NavLink
          to="/tools"
          className="hidden items-center gap-2 rounded-full border border-[#D6A84F]/40 bg-[#D6A84F]/10 px-5 py-2.5 text-sm font-semibold text-[#D6A84F] transition-all duration-300 hover:bg-[#D6A84F] hover:text-[#10090D] md:flex"
        >
          Get Started
          <ArrowUpRight size={16} />
        </NavLink>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-[#D6A84F] md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={27} /> : <Menu size={27} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-[#D6A84F]/10 bg-[#10090D] md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-sm transition-all duration-300 ${
                      isActive
                        ? "bg-[#D6A84F]/10 text-[#D6A84F]"
                        : "text-gray-400 hover:bg-[#D6A84F]/10 hover:text-[#D6A84F]"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <NavLink
                to="/tools"
                onClick={() => setIsOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#D6A84F] px-5 py-3 text-sm font-bold text-[#10090D] transition-all hover:bg-[#E8BD65]"
              >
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
