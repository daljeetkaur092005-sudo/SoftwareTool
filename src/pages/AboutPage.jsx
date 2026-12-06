
import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ShieldCheck,
  LockKeyhole,
  Target,
  Eye,
  Fingerprint,
  Network,
  Code2,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Cpu,
  Zap,
  Terminal,
  ScanLine,
  Sparkles,
} from "lucide-react";

const theme = {
  bg: "#141015",
  surface: "#201820",
  card: "#261D25",
  burgundy: "#7E344D",
  gold: "#D6B36A",
  goldLight: "#F0D99F",
  ivory: "#F4EBDD",
  muted: "#A99BA2",
};

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function Reveal({ children, className = "" }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={className}
      transition={reducedMotion ? { duration: 0 } : undefined}
    >
      {children}
    </motion.div>
  );
}

// Interactive canvas background
function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame;

    const mouse = { x: -1000, y: -1000 };
    let particles = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(
        85,
        Math.floor((width * height) / 14000)
      );

      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        baseX: Math.random() * width,
        baseY: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
      }));
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 180 && distance > 0) {
          const force = (180 - distance) / 180;
          p.x += (dx / distance) * force * 2.5;
          p.y += (dy / distance) * force * 2.5;
        }

        p.x += p.vx + (p.baseX - p.x) * 0.001;
        p.y += p.vy + (p.baseY - p.y) * 0.001;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });

      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach((other) => {
          const dx = p.x - other.x;
          const dy = p.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 145) {
            const opacity = (1 - distance / 145) * 0.22;

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(214,179,106,${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        });

        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(240,217,159,0.65)";
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none opacity-60"
    />
  );
}

const values = [
  {
    icon: ShieldCheck,
    title: "Security First",
    description:
      "We prioritize security in every layer, helping create safer and more resilient digital environments.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "Clear communication, responsible practices and honest security insights guide our approach.",
  },
  {
    icon: Zap,
    title: "Continuous Learning",
    description:
      "Technology evolves constantly. We believe in learning, adapting and improving every day.",
  },
  {
    icon: Fingerprint,
    title: "Responsible Innovation",
    description:
      "We encourage ethical exploration and responsible use of cybersecurity knowledge.",
  },
];

const capabilities = [
  {
    number: "01",
    icon: Network,
    title: "Network Security",
    description:
      "Understand network architecture, identify weaknesses and improve the security of connected systems.",
  },
  {
    number: "02",
    icon: Code2,
    title: "Application Security",
    description:
      "Explore secure coding practices and learn how to build applications with security in mind.",
  },
  {
    number: "03",
    icon: ScanLine,
    title: "Security Awareness",
    description:
      "Develop awareness of digital threats, common vulnerabilities and practical security principles.",
  },
  {
    number: "04",
    icon: Cpu,
    title: "Modern Technology",
    description:
      "Explore emerging technologies, automation and modern approaches to digital protection.",
  },
];

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="w-8 h-px bg-[#D6B36A]" />
      <span className="text-[#D6B36A] text-xs tracking-[0.3em] uppercase font-semibold">
        {children}
      </span>
    </div>
  );
}

function AboutHero() {
  return (
    <section className="relative min-h-[660px] flex items-center px-6 lg:px-20 pt-32 pb-24 overflow-hidden">
      <div className="absolute top-20 right-[-100px] w-[420px] h-[420px] rounded-full bg-[#7E344D]/10 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionLabel>ABOUT NOIR SECURITY LAB</SectionLabel>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.08] text-[#F4EBDD]"
          >
            Defending
            <br />
            The <span className="text-[#D6B36A]">Digital</span>
            <br />
            Frontier.
          </motion.h1>

          <p className="text-[#A99BA2] leading-8 text-base lg:text-lg max-w-xl mt-7">
            We explore the world of cybersecurity, technology and
            digital protection with one clear purpose — making
            security knowledge more accessible and understandable.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#our-mission"
              className="inline-flex items-center gap-3 bg-[#D6B36A] text-[#141015] px-7 py-4 rounded-sm font-semibold hover:bg-[#F0D99F] transition"
            >
              Explore Our Mission
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#our-approach"
              className="inline-flex items-center gap-3 border border-[#5A4851] text-[#F4EBDD] px-7 py-4 rounded-sm hover:border-[#D6B36A] transition"
            >
              Our Approach
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1 }}
          className="relative max-w-lg mx-auto w-full"
        >
          <div className="absolute inset-5 border border-[#D6B36A]/20 rotate-6 rounded-2xl" />

          <div className="relative bg-gradient-to-br from-[#35232F] to-[#19141B] border border-[#6A4A54] p-8 sm:p-12 rounded-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#7E344D]/20 blur-3xl rounded-full" />

            <div className="relative flex justify-between items-center">
              <span className="text-xs text-[#D6B36A] tracking-[0.25em]">
                SYSTEM STATUS
              </span>
              <span className="flex items-center gap-2 text-xs text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                ACTIVE
              </span>
            </div>

            <div className="relative py-16 flex justify-center">
              <div className="absolute w-64 h-64 border border-[#D6B36A]/10 rounded-full animate-[spin_25s_linear_infinite]" />
              <div className="absolute w-48 h-48 border border-dashed border-[#D6B36A]/30 rounded-full animate-[spin_18s_linear_infinite_reverse]" />

              <div className="w-36 h-36 rounded-full bg-[#7E344D]/20 border border-[#D6B36A]/50 flex items-center justify-center shadow-[0_0_70px_rgba(214,179,106,0.12)]">
                <ShieldCheck size={75} strokeWidth={1.2} className="text-[#D6B36A]" />
              </div>
            </div>

            <div className="relative grid grid-cols-2 gap-4">
              <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                <div className="text-xs text-[#A99BA2] mb-2">CORE SYSTEM</div>
                <div className="text-[#F4EBDD] font-semibold flex items-center gap-2">
                  <LockKeyhole size={15} className="text-[#D6B36A]" />
                  Protected
                </div>
              </div>
              <div className="bg-black/20 p-4 rounded-lg border border-white/5">
                <div className="text-xs text-[#A99BA2] mb-2">NETWORK</div>
                <div className="text-[#F4EBDD] font-semibold flex items-center gap-2">
                  <Globe size={15} className="text-[#D6B36A]" />
                  Connected
                </div>
              </div>
            </div>

            <div className="relative mt-5 border-t border-white/10 pt-4 flex justify-between text-[10px] tracking-widest text-[#A99BA2]">
              <span>NOIR SECURITY LAB</span>
              <span>SECURE BY DESIGN</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MissionVision() {
  return (
    <section id="our-mission" className="relative z-10 px-6 lg:px-20 py-24">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <SectionLabel>WHY WE EXIST</SectionLabel>
          <h2 className="text-4xl sm:text-5xl text-[#F4EBDD] font-semibold">
            Our Purpose. Our <span className="text-[#D6B36A]">Direction.</span>
          </h2>
          <p className="text-[#A99BA2] mt-5 leading-8">
            Building a stronger understanding of cybersecurity through
            knowledge, awareness and responsible innovation.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full bg-[#201820] border border-[#49343F] hover:border-[#D6B36A]/50 p-9 sm:p-12 rounded-xl transition duration-500 group">
              <div className="w-14 h-14 rounded-xl bg-[#7E344D]/20 flex items-center justify-center text-[#D6B36A] mb-8">
                <Target size={28} />
              </div>
              <span className="text-xs tracking-[0.3em] text-[#D6B36A]">01 / OUR MISSION</span>
              <h3 className="text-3xl text-[#F4EBDD] font-semibold mt-4 mb-5">
                Make Security Knowledge Accessible.
              </h3>
              <p className="text-[#A99BA2] leading-8">
                Our mission is to make cybersecurity concepts easier
                to understand, encourage responsible learning and
                help people develop a stronger digital security mindset.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="h-full bg-gradient-to-br from-[#35232F] to-[#201820] border border-[#49343F] hover:border-[#D6B36A]/50 p-9 sm:p-12 rounded-xl transition duration-500">
              <div className="w-14 h-14 rounded-xl bg-[#D6B36A]/10 flex items-center justify-center text-[#D6B36A] mb-8">
                <Eye size={28} />
              </div>
              <span className="text-xs tracking-[0.3em] text-[#D6B36A]">02 / OUR VISION</span>
              <h3 className="text-3xl text-[#F4EBDD] font-semibold mt-4 mb-5">
                A More Secure Digital World.
              </h3>
              <p className="text-[#A99BA2] leading-8">
                We envision a digital environment where security
                awareness is part of everyday technology and
                individuals understand the importance of protecting
                their digital presence.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ValuesSection() {
  return (
    <section className="relative z-10 px-6 lg:px-20 py-24 bg-[#1B151C]/70">
      <div className="max-w-7xl mx-auto">
        <Reveal className="max-w-2xl mb-14">
          <SectionLabel>WHAT GUIDES US</SectionLabel>
          <h2 className="text-4xl sm:text-5xl text-[#F4EBDD] font-semibold">
            Principles Behind <span className="text-[#D6B36A]">Our Work.</span>
          </h2>
          <p className="text-[#A99BA2] mt-5 leading-8">
            Strong digital security starts with the right mindset.
            These principles shape everything we explore.
          </p>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="h-full bg-[#261D25] border border-[#49343F] hover:border-[#D6B36A]/60 rounded-xl p-7 transition-colors duration-300"
                >
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#7E344D]/20 text-[#D6B36A] mb-7">
                    <Icon size={24} />
                  </div>

                  <span className="text-xs text-[#D6B36A] tracking-widest">
                    0{index + 1}
                  </span>

                  <h3 className="text-xl text-[#F4EBDD] font-semibold mt-3 mb-4">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#A99BA2] leading-7">
                    {item.description}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ApproachSection() {
  return (
    <section
      id="our-approach"
      className="relative z-10 px-6 lg:px-20 py-24"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <SectionLabel>OUR APPROACH</SectionLabel>
          <h2 className="text-4xl sm:text-5xl text-[#F4EBDD] font-semibold leading-tight">
            Understanding Security
            <br />
            <span className="text-[#D6B36A]">Beyond The Surface.</span>
          </h2>

          <p className="text-[#A99BA2] leading-8 mt-7">
            Cybersecurity is not just about tools or technology.
            It is about understanding systems, recognizing risks
            and making informed decisions.
          </p>

          <div className="mt-9 space-y-5">
            {[
              "Learn the fundamentals before exploring advanced concepts.",
              "Understand vulnerabilities through safe, authorized environments.",
              "Promote ethical practices and responsible technology use.",
              "Keep learning as the digital landscape evolves.",
            ].map((text) => (
              <div key={text} className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="text-[#D6B36A] shrink-0 mt-1"
                />
                <p className="text-[#D5C8CC] text-sm leading-7">{text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="relative bg-[#201820] border border-[#49343F] rounded-xl p-7 sm:p-10 overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#7E344D]/20 blur-3xl" />

            <div className="relative flex justify-between items-center border-b border-white/10 pb-5">
              <div className="flex items-center gap-2 text-[#F4EBDD]">
                <Terminal size={18} className="text-[#D6B36A]" />
                <span className="text-sm font-semibold">security_approach.sh</span>
              </div>
              <span className="text-xs text-[#A99BA2]">LIVE PROCESS</span>
            </div>

            <div className="relative py-8 font-mono text-sm space-y-5">
              <p className="text-[#A99BA2]">01 <span className="text-[#D6B36A]">initialize</span>_learning()</p>
              <p className="text-[#A99BA2]">02 <span className="text-[#D6B36A]">analyze</span>_systems()</p>
              <p className="text-[#A99BA2]">03 <span className="text-[#D6B36A]">understand</span>_risks()</p>
              <p className="text-[#A99BA2]">04 <span className="text-[#D6B36A]">practice</span>_responsibly()</p>
              <p className="text-[#A99BA2]">05 <span className="text-[#D6B36A]">improve</span>_security()</p>

              <div className="border-t border-white/10 pt-5 mt-8">
                <span className="text-emerald-400">●</span>
                <span className="text-[#F4EBDD] ml-3">
                  Process completed successfully
                </span>
              </div>
            </div>

            <div className="relative bg-black/20 rounded-lg p-4 flex items-center gap-3">
              <Sparkles className="text-[#D6B36A]" size={20} />
              <span className="text-xs text-[#A99BA2]">
                Knowledge is the foundation of digital resilience.
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CapabilitiesSection() {
  return (
    <section className="relative z-10 px-6 lg:px-20 py-24 bg-[#1B151C]/70">
      <div className="max-w-7xl mx-auto">
        <Reveal className="text-center max-w-3xl mx-auto mb-16">
          <SectionLabel>WHAT WE EXPLORE</SectionLabel>
          <h2 className="text-4xl sm:text-5xl text-[#F4EBDD] font-semibold">
            Areas Of <span className="text-[#D6B36A]">Focus.</span>
          </h2>
          <p className="text-[#A99BA2] mt-5 leading-8">
            Exploring the technologies and concepts that shape
            modern cybersecurity.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-5">
          {capabilities.map((item) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.number}>
                <div className="group flex gap-6 bg-[#261D25] border border-[#49343F] hover:border-[#D6B36A]/50 p-7 sm:p-9 rounded-xl transition duration-500">
                  <div className="text-3xl font-semibold text-[#D6B36A]/40">
                    {item.number}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl text-[#F4EBDD] font-semibold">
                        {item.title}
                      </h3>
                      <Icon className="text-[#D6B36A]" size={23} />
                    </div>
                    <p className="text-[#A99BA2] text-sm leading-7 mt-4">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function AboutCTA() {
  return (
    <section className="relative z-10 px-6 lg:px-20 py-24">
      <Reveal>
        <div className="max-w-7xl mx-auto relative overflow-hidden rounded-2xl border border-[#8B6845]/40 bg-gradient-to-br from-[#38232F] via-[#241A23] to-[#171319] p-10 sm:p-16 text-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-40 bg-[#D6B36A]/10 blur-[90px]" />

          <div className="relative">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#D6B36A]/10 border border-[#D6B36A]/30 flex items-center justify-center text-[#D6B36A] mb-7">
              <ShieldCheck size={28} />
            </div>

            <SectionLabel>THE NEXT STEP</SectionLabel>

            <h2 className="text-4xl sm:text-5xl text-[#F4EBDD] font-semibold">
              Build A More Secure
              <br />
              <span className="text-[#D6B36A]">Digital Future.</span>
            </h2>

            <p className="max-w-xl mx-auto text-[#A99BA2] mt-6 leading-8">
              Explore cybersecurity concepts, develop your knowledge
              and become more aware of the digital world.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-3 mt-9 bg-[#D6B36A] text-[#141015] px-8 py-4 rounded-sm font-semibold hover:bg-[#F0D99F] transition"
            >
              Get In Touch
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main
      className="relative min-h-screen overflow-hidden bg-[#141015] text-[#F4EBDD]"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <ParticleBackground />

      <div className="relative z-10">
        <AboutHero />
        <MissionVision />
        <ValuesSection />
        <ApproachSection />
        <CapabilitiesSection />
        <AboutCTA />

        <footer className="border-t border-[#49343F] px-6 lg:px-20 py-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-[#D6B36A]" size={23} />
              <span className="font-semibold tracking-widest text-sm">
                NOIR <span className="text-[#D6B36A]">SECURITY LAB</span>
              </span>
            </div>

            <p className="text-xs text-[#A99BA2] text-center">
              © {new Date().getFullYear()} NOIR Security Lab. All rights reserved.
            </p>

            <span className="text-xs text-[#D6B36A] tracking-widest">
              THINK SECURE. STAY AWARE.
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}
