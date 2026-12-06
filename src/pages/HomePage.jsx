
import React, { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  ShieldCheck,
  LockKeyhole,
  Globe,
  Server,
  Code2,
  Cookie,
  ClipboardCheck,
  ArrowUpRight,
  ArrowRight,
  Terminal,
  Activity,
  ScanLine,
  Zap,
  CheckCircle2,
  Fingerprint,
  ChevronRight,
  Sparkles,
  BrainCircuit,
  Bot,
  Network,
  Cpu,
  Radio,
  Eye,
} from "lucide-react";

// THEME
const theme = {
  background: "#141015",
  surface: "#201820",
  card: "#261D25",
  burgundy: "#7E344D",
  gold: "#D6B36A",
  goldLight: "#F0D99F",
  ivory: "#F4EBDD",
  muted: "#A99BA2",
};

// ANIMATIONS
const fadeUp = {
  hidden: { opacity: 0, y: 45, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
};

const reveal = {
  hidden: { opacity: 0, y: 55, scale: 0.96, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const revealLeft = {
  hidden: { opacity: 0, x: -100, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

const revealRight = {
  hidden: { opacity: 0, x: 100, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    x: 0,
    filter: "blur(0px)",
    transition: { duration: 1, ease: [0.22, 1, 0.36, 1] },
  },
};

// TOOLS
const tools = [
  {
    icon: LockKeyhole,
    title: "SSL Certificate",
    description: "Check SSL certificates, expiration dates and secure connections.",
    tag: "ENCRYPTION",
    color: "#D6B36A",
  },
  {
    icon: Globe,
    title: "DNS Analyzer",
    description: "Inspect DNS records and review your domain configuration.",
    tag: "NETWORK",
    color: "#C49B68",
  },
  {
    icon: ShieldCheck,
    title: "HTTP Headers",
    description: "Review important security headers and configuration.",
    tag: "SECURITY",
    color: "#D6B36A",
  },
  {
    icon: Server,
    title: "Port Exposure",
    description: "Review exposed services on systems you are authorized to test.",
    tag: "INFRASTRUCTURE",
    color: "#C49B68",
  },
  {
    icon: Code2,
    title: "Tech Detector",
    description: "Identify publicly visible technologies used by a website.",
    tag: "TECHNOLOGY",
    color: "#D6B36A",
  },
  {
    icon: Cookie,
    title: "Cookie Analyzer",
    description: "Review cookie flags and browser security configurations.",
    tag: "PRIVACY",
    color: "#C49B68",
  },
  {
    icon: ClipboardCheck,
    title: "Security Audit",
    description: "Review common website security practices with a checklist.",
    tag: "AUDIT",
    color: "#D6B36A",
  },
  {
    icon: Fingerprint,
    title: "OWASP Checklist",
    description: "Explore common web application security risks and controls.",
    tag: "OWASP",
    color: "#C49B68",
  },
];

const stats = [
  { value: "08", label: "Security Tools" },
  { value: "24/7", label: "Security Awareness" },
  { value: "100%", label: "Developer Focus" },
  { value: "OWASP", label: "Inspired Checks" },
];

// REVEAL
function Reveal({ children, className = "", direction = "up" }) {
  const reduceMotion = useReducedMotion();

  const variants =
    direction === "left"
      ? revealLeft
      : direction === "right"
      ? revealRight
      : fadeUp;

  return (
    <motion.div
      className={className}
      variants={variants}
      initial={reduceMotion ? false : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -50px 0px" }}
    >
      {children}
    </motion.div>
  );
}

// SCROLL PROGRESS
function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="fixed left-0 top-0 z-[100] h-[3px] w-full bg-white/[0.04]">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#7E344D] via-[#D6B36A] to-[#F0D99F] shadow-[0_0_12px_rgba(214,179,106,0.7)]"
        style={{ scaleX: reduceMotion ? 0 : smoothProgress }}
      />
    </div>
  );
}

// PARTICLE BACKGROUND
function ParticleBackground() {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const glowY = useTransform(scrollY, [0, 2000], [0, 180]);
  const smoothGlowY = useSpring(glowY, { stiffness: 45, damping: 20 });

  const mouseRef = useRef({ x: null, y: null, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrame;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];

    const mouse = mouseRef.current;

    const createParticles = () => {
      const particleCount = Math.min(
        Math.floor((width * height) / 11000),
        115
      );

      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.5 + 0.8,
        opacity: Math.random() * 0.5 + 0.25,
      }));
    };

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const handleMouseMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const drawBackground = () => {
      ctx.clearRect(0, 0, width, height);

      if (mouse.active) {
        const glow = ctx.createRadialGradient(
          mouse.x, mouse.y, 0, mouse.x, mouse.y, 230
        );

        glow.addColorStop(0, "rgba(214,179,106,0.09)");
        glow.addColorStop(0.4, "rgba(126,52,77,0.07)");
        glow.addColorStop(1, "rgba(20,16,21,0)");

        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (mouse.active) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 180 && distance > 0) {
            const force = (180 - distance) / 180;
            const angle = Math.atan2(dy, dx);
            particle.x += Math.cos(angle) * force * 2.5;
            particle.y += Math.sin(angle) * force * 2.5;
          }
        }

        if (particle.x < 0 || particle.x > width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > height) particle.vy *= -1;

        particle.x = Math.max(0, Math.min(width, particle.x));
        particle.y = Math.max(0, Math.min(height, particle.y));

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(240,217,159,${particle.opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#D6B36A";
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 145) {
            const opacity = (1 - distance / 145) * 0.35;

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(214,179,106,${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      if (mouse.active) {
        particles.forEach((particle) => {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 190) {
            const opacity = (1 - distance / 190) * 0.65;

            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(particle.x, particle.y);
            ctx.strokeStyle = `rgba(240,217,159,${opacity})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        });

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#F0D99F";
        ctx.shadowBlur = 18;
        ctx.shadowColor = "#D6B36A";
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationFrame = requestAnimationFrame(drawBackground);
    };

    resizeCanvas();

    if (!reduceMotion) {
      drawBackground();
    }

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [reduceMotion]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        style={{ y: reduceMotion ? 0 : smoothGlowY }}
        className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-[#7E344D]/20 blur-[150px]"
      />
      <motion.div
        style={{ y: reduceMotion ? 0 : smoothGlowY }}
        className="absolute -right-40 top-1/3 h-[500px] w-[500px] rounded-full bg-[#D6B36A]/10 blur-[150px]"
      />
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#7E344D]/10 blur-[160px]" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(214,179,106,0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(214,179,106,0.3) 1px, transparent 1px)
          `,
          backgroundSize: "65px 65px",
          maskImage: "linear-gradient(to bottom, black, transparent 90%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#141015] to-transparent" />
    </div>
  );
}

// SECURITY SHIELD
function SecurityShield() {
  return (
    <div className="relative mx-auto flex h-[390px] w-full max-w-[440px] items-center justify-center sm:h-[460px]">
      <motion.div
        className="absolute h-64 w-64 rounded-full bg-[#D6B36A]/15 blur-[80px]"
        animate={{ scale: [0.8, 1.25, 0.8], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        className="absolute h-[300px] w-[300px] rounded-full border border-[#D6B36A]/30 sm:h-[360px] sm:w-[360px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-[#F0D99F] shadow-[0_0_15px_#D6B36A]" />
      </motion.div>

      <motion.div
        className="absolute h-[250px] w-[340px] rounded-[50%] border border-[#D6B36A]/25"
        animate={{ rotate: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute h-[210px] w-[210px] rounded-full border border-dashed border-[#D6B36A]/25"
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="relative z-10 flex h-48 w-48 items-center justify-center rounded-[42px] border border-[#D6B36A]/50 bg-gradient-to-br from-[#603044] via-[#291D27] to-[#17131A] shadow-[0_0_70px_rgba(214,179,106,0.18)] sm:h-56 sm:w-56"
        animate={{ y: [0, -14, 0], rotateY: [0, 8, 0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="absolute inset-3 rounded-[34px] border border-[#F0D99F]/15" />
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <ShieldCheck
            size={108}
            strokeWidth={1.1}
            className="text-[#F0D99F] drop-shadow-[0_0_25px_rgba(214,179,106,0.65)]"
          />
        </motion.div>
        <motion.div
          className="absolute inset-x-5 h-[2px] bg-gradient-to-r from-transparent via-[#F0D99F] to-transparent shadow-[0_0_15px_#D6B36A]"
          animate={{ top: ["15%", "85%", "15%"] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      <motion.div
        className="absolute left-0 top-12 z-20 rounded-xl border border-[#D6B36A]/25 bg-[#211820]/90 p-3 shadow-xl backdrop-blur-xl sm:left-2"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 size={17} className="text-[#D6B36A]" />
          <span className="text-xs text-[#F4EBDD]">Protection active</span>
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-12 right-0 z-20 rounded-xl border border-[#D6B36A]/25 bg-[#211820]/90 p-3 shadow-xl backdrop-blur-xl"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 4.5, repeat: Infinity }}
      >
        <div className="flex items-center gap-2">
          <Activity size={17} className="text-[#D6B36A]" />
          <span className="text-xs text-[#F4EBDD]">System monitored</span>
        </div>
      </motion.div>
    </div>
  );
}

// RADAR
function Radar() {
  return (
    <div className="relative flex h-48 w-48 items-center justify-center overflow-hidden rounded-full border border-[#D6B36A]/25 bg-[#1C1720]">
      {[1, 2, 3].map((ring) => (
        <div
          key={ring}
          className="absolute rounded-full border border-[#D6B36A]/20"
          style={{ width: `${ring * 65}px`, height: `${ring * 65}px` }}
        />
      ))}

      <motion.div
        className="absolute h-full w-full rounded-full"
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, rgba(214,179,106,0.02) 230deg, rgba(214,179,106,0.4) 360deg)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute h-2 w-2 rounded-full bg-[#F0D99F] shadow-[0_0_15px_#D6B36A]"
        animate={{ scale: [1, 1.8, 1], opacity: [1, 0.4, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      />

      <ScanLine size={28} className="relative z-10 text-[#F0D99F]" />
    </div>
  );
}

// TERMINAL
function TerminalWindow() {
  const lines = [
    "> Initializing security environment...",
    "> Checking SSL configuration...",
    "> Reviewing HTTP security headers...",
    "> Analyzing DNS records...",
    "> Ready for authorized security review.",
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#D6B36A]/20 bg-[#17131A] shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-[#D6B36A]" />
          <span className="text-xs text-[#B9A9AF]">noir-terminal</span>
        </div>
        <div className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#D6B36A]" />
          <span className="h-2 w-2 rounded-full bg-[#A65D78]" />
          <span className="h-2 w-2 rounded-full bg-[#8D7D85]" />
        </div>
      </div>

      <div className="space-y-4 p-5 font-mono text-xs sm:text-sm">
        {lines.map((line, index) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.7, duration: 0.5 }}
            className="text-[#D6B36A]"
          >
            {line}
          </motion.p>
        ))}
        <motion.span
          className="inline-block h-4 w-2 bg-[#F0D99F]"
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      </div>
    </div>
  );
}

// TOOL CARD
function ToolCard({ tool }) {
  const Icon = tool.icon;

  return (
    <motion.div
      variants={reveal}
      whileHover={{ y: -10, rotateX: 3, rotateY: -3, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      style={{ transformPerspective: 1000 }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#241C25] p-6 transition-colors hover:border-[#D6B36A]/50"
    >
      <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[#D6B36A]/10 blur-3xl" />

      <div className="relative z-10">
        <div className="mb-7 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6B36A]/20 bg-[#D6B36A]/10">
            <Icon size={23} style={{ color: tool.color }} />
          </div>
          <span className="text-[9px] tracking-[0.2em] text-[#A99BA2]">
            {tool.tag}
          </span>
        </div>

        <h3 className="mb-3 text-lg font-semibold text-[#F4EBDD]">
          {tool.title}
        </h3>
        <p className="min-h-[52px] text-sm leading-6 text-[#A99BA2]">
          {tool.description}
        </p>
        <a
          href="/tools"
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#D6B36A] transition-all group-hover:gap-4"
        >
          Explore tool <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.div>
  );
}

// NEURAL NETWORK
function NeuralNetwork() {
  const nodes = [
    { x: "15%", y: "25%", delay: 0 },
    { x: "15%", y: "50%", delay: 0.3 },
    { x: "15%", y: "75%", delay: 0.6 },
    { x: "50%", y: "15%", delay: 0.2 },
    { x: "50%", y: "38%", delay: 0.5 },
    { x: "50%", y: "62%", delay: 0.8 },
    { x: "50%", y: "85%", delay: 1.1 },
    { x: "85%", y: "25%", delay: 0.4 },
    { x: "85%", y: "50%", delay: 0.7 },
    { x: "85%", y: "75%", delay: 1 },
  ];

  const connections = [
    [0, 3], [0, 4], [1, 3], [1, 4], [1, 5],
    [2, 5], [2, 6], [3, 7], [3, 8], [4, 7],
    [4, 8], [4, 9], [5, 8], [5, 9], [6, 8], [6, 9],
  ];

  return (
    <div className="relative h-[280px] w-full overflow-hidden rounded-2xl border border-[#D6B36A]/15 bg-[#17131A]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(126,52,77,0.18),transparent_65%)]" />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {connections.map(([from, to], index) => (
          <motion.line
            key={index}
            x1={parseFloat(nodes[from].x)}
            y1={parseFloat(nodes[from].y)}
            x2={parseFloat(nodes[to].x)}
            y2={parseFloat(nodes[to].y)}
            stroke="#D6B36A"
            strokeWidth="0.35"
            initial={{ opacity: 0.1 }}
            animate={{ opacity: [0.1, 0.7, 0.1] }}
            transition={{ duration: 2.5, delay: index * 0.12, repeat: Infinity }}
          />
        ))}
      </svg>

      {nodes.map((node, index) => (
        <motion.div
          key={index}
          className="absolute z-10 flex h-3 w-3 items-center justify-center rounded-full border border-[#F0D99F] bg-[#D6B36A] shadow-[0_0_15px_rgba(214,179,106,0.7)]"
          style={{
            left: node.x,
            top: node.y,
            transform: "translate(-50%, -50%)",
          }}
          animate={{ scale: [0.7, 1.4, 0.7], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, delay: node.delay, repeat: Infinity }}
        />
      ))}

      <motion.div
        className="absolute left-1/2 top-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-[#D6B36A]/50 bg-[#30202B] shadow-[0_0_35px_rgba(214,179,106,0.25)]"
        animate={{
          y: ["-50%", "calc(-50% - 5px)", "-50%"],
          boxShadow: [
            "0 0 20px rgba(214,179,106,0.15)",
            "0 0 40px rgba(214,179,106,0.4)",
            "0 0 20px rgba(214,179,106,0.15)",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <BrainCircuit size={29} className="text-[#F0D99F]" />
      </motion.div>

      <div className="absolute bottom-3 left-4 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D6B36A]" />
        <span className="text-[9px] tracking-[0.2em] text-[#A99BA2]">
          NEURAL NETWORK VISUALIZATION
        </span>
      </div>
    </div>
  );
}

// ROBOT VISUAL
function RobotVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-[310px] items-center justify-center overflow-hidden rounded-2xl border border-[#D6B36A]/15 bg-[#17131A]">
      <div className="absolute h-44 w-44 rounded-full bg-[#7E344D]/25 blur-[75px]" />
      <div className="absolute bottom-0 h-24 w-64 rounded-full bg-[#D6B36A]/10 blur-[55px]" />

      <motion.div
        className="absolute h-48 w-48 rounded-full border border-dashed border-[#D6B36A]/25"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute h-56 w-56 rounded-full border border-[#D6B36A]/10"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        <span className="absolute left-1/2 top-0 h-2 w-2 rounded-full bg-[#F0D99F] shadow-[0_0_12px_#D6B36A]" />
      </motion.div>

      <motion.div
        className="relative z-10 flex flex-col items-center"
        animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="relative flex h-8 flex-col items-center">
          <motion.span
            className="h-3 w-3 rounded-full border border-[#F0D99F] bg-[#D6B36A] shadow-[0_0_15px_#D6B36A]"
            animate={reduceMotion ? undefined : { opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <div className="h-5 w-[2px] bg-[#D6B36A]" />
        </div>

        <div className="relative w-36 rounded-[28px] border border-[#D6B36A]/60 bg-gradient-to-br from-[#563044] via-[#30202B] to-[#17131A] p-3 shadow-[0_0_40px_rgba(214,179,106,0.2)]">
          <div className="absolute -left-3 top-10 h-8 w-3 rounded-l-lg border border-[#D6B36A]/40 bg-[#3B2632]" />
          <div className="absolute -right-3 top-10 h-8 w-3 rounded-r-lg border border-[#D6B36A]/40 bg-[#3B2632]" />

          <div className="rounded-[20px] border border-[#D6B36A]/20 bg-[#17131A] px-3 py-5">
            <div className="flex items-center justify-center gap-5">
              {[0, 1].map((eye) => (
                <motion.span
                  key={eye}
                  className="h-3.5 w-3.5 rounded-full bg-[#F0D99F] shadow-[0_0_14px_#D6B36A]"
                  animate={reduceMotion ? undefined : { opacity: [1, 0.35, 1] }}
                  transition={{ duration: 2, delay: eye * 0.3, repeat: Infinity }}
                />
              ))}
            </div>
            <div className="mx-auto mt-4 h-1 w-10 rounded-full bg-[#D6B36A]/70" />
          </div>
          <div className="absolute -bottom-2 left-1/2 h-3 w-10 -translate-x-1/2 rounded-full border border-[#D6B36A]/30 bg-[#30202B]" />
        </div>

        <div className="relative mt-3 flex h-20 w-28 items-center justify-center rounded-2xl border border-[#D6B36A]/50 bg-gradient-to-b from-[#3B2632] to-[#201820] shadow-[0_0_30px_rgba(214,179,106,0.12)]">
          <div className="absolute inset-2 rounded-xl border border-[#D6B36A]/15" />
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D6B36A]/30 bg-[#17131A]">
            <Bot size={23} className="text-[#F0D99F]" />
          </div>
          <span className="absolute -left-3 top-5 h-10 w-3 rounded-l-lg border border-[#D6B36A]/40 bg-[#3B2632]" />
          <span className="absolute -right-3 top-5 h-10 w-3 rounded-r-lg border border-[#D6B36A]/40 bg-[#3B2632]" />
        </div>

        <div className="mt-2 flex gap-4">
          <div className="h-5 w-7 rounded-b-lg border border-[#D6B36A]/40 bg-[#30202B]" />
          <div className="h-5 w-7 rounded-b-lg border border-[#D6B36A]/40 bg-[#30202B]" />
        </div>
      </motion.div>

      <motion.div
        className="absolute left-3 top-5 flex items-center gap-2 rounded-lg border border-[#D6B36A]/20 bg-[#211820]/90 px-3 py-2"
        animate={reduceMotion ? undefined : { x: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Radio size={13} className="text-[#D6B36A]" />
        <span className="text-[9px] tracking-wider text-[#D6B36A]">AI ONLINE</span>
      </motion.div>

      <motion.div
        className="absolute bottom-5 right-3 flex items-center gap-2 rounded-lg border border-[#D6B36A]/20 bg-[#211820]/90 px-3 py-2"
        animate={reduceMotion ? undefined : { x: [0, 4, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <Eye size={13} className="text-[#D6B36A]" />
        <span className="text-[9px] tracking-wider text-[#D6B36A]">MONITORING</span>
      </motion.div>
    </div>
  );
}

// AI DASHBOARD
function AIIntelligencePanel() {
  const analysisItems = [
    {
      icon: LockKeyhole,
      title: "SSL Configuration",
      detail: "Certificate configuration review",
      status: "REVIEWED",
    },
    {
      icon: Globe,
      title: "Network Signals",
      detail: "Public configuration insights",
      status: "ANALYZED",
    },
    {
      icon: ShieldCheck,
      title: "Security Headers",
      detail: "Browser protection configuration",
      status: "CHECKED",
    },
  ];

  return (
    <div className="relative h-full overflow-hidden rounded-3xl border border-[#D6B36A]/20 bg-[#211820]/90 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-7">
      <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#7E344D]/20 blur-[90px]" />

      <div className="relative z-10">
        <div className="mb-7 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D6B36A]/30 bg-[#D6B36A]/10">
              <Bot size={23} className="text-[#F0D99F]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#F4EBDD]">
                NOIR AI Intelligence
              </h3>
              <p className="mt-1 text-[10px] text-[#A99BA2]">
                Security analysis interface
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#D6B36A]/20 bg-[#D6B36A]/10 px-3 py-1.5">
            <motion.span
              className="h-1.5 w-1.5 rounded-full bg-[#D6B36A]"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <span className="text-[9px] tracking-wider text-[#E5C77E]">DEMO</span>
          </div>
        </div>

        <div className="mb-5 rounded-2xl border border-[#D6B36A]/15 bg-[#17131A] p-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-xs font-medium text-[#E8DCC7]">
              Intelligence overview
            </span>
            <Sparkles size={16} className="text-[#D6B36A]" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { value: "SSL", label: "Encryption" },
              { value: "DNS", label: "Network" },
              { value: "HTTP", label: "Headers" },
            ].map((item, index) => (
              <motion.div
                key={item.value}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="rounded-xl border border-white/[0.06] bg-[#241C25] p-3 text-center"
              >
                <p className="text-sm font-semibold text-[#D6B36A]">{item.value}</p>
                <p className="mt-1 text-[9px] text-[#A99BA2]">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {analysisItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.18 }}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#261D25]/80 p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#D6B36A]/10">
                    <Icon size={17} className="text-[#D6B36A]" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#F4EBDD]">
                      {item.title}
                    </p>
                    <p className="mt-1 truncate text-[10px] text-[#A99BA2]">
                      {item.detail}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[8px] tracking-wider text-[#D6B36A]">
                  {item.status}
                </span>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
          <span className="text-[10px] text-[#A99BA2]">
            AI visualization preview
          </span>
          <span className="flex items-center gap-1.5 text-[10px] text-[#D6B36A]">
            <Activity size={13} />
            Interface active
          </span>
        </div>
      </div>
    </div>
  );
}

// AI FEATURE CARD
function AIFeatureCard({ icon: Icon, title, description, number }) {
  return (
    <motion.div
      variants={reveal}
      whileHover={{ y: -8 }}
      className="group relative h-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#241C25] p-6 transition-all duration-300 hover:border-[#D6B36A]/40"
    >
      <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-[#7E344D]/20 blur-3xl transition-all group-hover:bg-[#D6B36A]/10" />

      <div className="relative z-10">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D6B36A]/20 bg-[#D6B36A]/10">
            <Icon size={23} className="text-[#D6B36A]" />
          </div>
          <span className="text-xs tracking-[0.2em] text-[#8D7D85]">{number}</span>
        </div>
        <h3 className="text-lg font-semibold text-[#F4EBDD]">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-[#A99BA2]">{description}</p>
      </div>
    </motion.div>
  );
}

// AI INTELLIGENCE SECTION
function AIIntelligenceSection() {
  const features = [
    {
      icon: ScanLine,
      title: "Intelligent Analysis",
      description: "Organize security observations into understandable insights.",
    },
    {
      icon: Network,
      title: "Connected Intelligence",
      description: "Visualize relationships between different security concepts.",
    },
    {
      icon: Bot,
      title: "AI Security Assistant",
      description: "Explore technical concepts with a conversational assistant interface.",
    },
  ];

  return (
    <section
      id="ai-intelligence"
      className="relative z-10 overflow-hidden border-b border-white/[0.06] bg-[#141015]/90 px-5 py-24 backdrop-blur-sm lg:px-8 lg:py-28"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#7E344D]/20 blur-[130px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#D6B36A]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* SECTION HEADING */}
        <Reveal>
          <div className="mb-16 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D6B36A]/25 bg-[#D6B36A]/[0.07] px-4 py-2">
              <Sparkles size={14} className="text-[#D6B36A]" />
              <span className="text-[10px] tracking-[0.25em] text-[#E5C77E]">
                ARTIFICIAL INTELLIGENCE
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Intelligence Meets <br />
              <span className="bg-gradient-to-r from-[#D6B36A] via-[#F0D99F] to-[#A65D78] bg-clip-text text-transparent">
                Cyber Security.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#A99BA2] sm:text-base">
              Explore how AI-assisted intelligence can help developers
              understand security information, organize findings and make
              better-informed decisions.
            </p>
          </div>
        </Reveal>

        {/* INTRO + DASHBOARD */}
        <div className="grid items-stretch gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal direction="left">
            <div className="flex h-full flex-col justify-center py-2">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D6B36A]/30 bg-gradient-to-br from-[#7E344D]/40 to-[#D6B36A]/10">
                <BrainCircuit size={29} className="text-[#F0D99F]" />
              </div>

              <p className="mb-4 text-xs tracking-[0.3em] text-[#D6B36A]">
                AI-POWERED INTELLIGENCE
              </p>

              <h3 className="text-3xl font-semibold leading-tight sm:text-4xl">
                Smarter Insights. <br />
                <span className="text-[#D6B36A]">Clearer Decisions.</span>
              </h3>

              <p className="mt-6 max-w-xl text-sm leading-8 text-[#A99BA2]">
                Modern security workflows can involve large amounts of
                technical information. AI-assisted systems can help organize
                findings, explain security concepts and make complex
                information easier to understand.
              </p>

              <div className="mt-9 space-y-6">
                {features.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 }}
                      className="flex items-start gap-4"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D6B36A]/20 bg-[#D6B36A]/10">
                        <Icon size={19} className="text-[#D6B36A]" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#F4EBDD]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-xs leading-6 text-[#A99BA2]">
                          {item.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <a
                href="#features"
                className="mt-9 inline-flex w-fit items-center gap-3 rounded-full border border-[#D6B36A]/30 px-6 py-3 text-sm font-medium text-[#D6B36A] transition-all hover:bg-[#D6B36A] hover:text-[#17131A]"
              >
                Explore AI Features <ArrowUpRight size={16} />
              </a>
            </div>
          </Reveal>

          <Reveal direction="right">
            <AIIntelligencePanel />
          </Reveal>
        </div>

        {/* VISUALIZATION ROW */}
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="h-full">
              <div className="mb-4">
                <p className="text-[10px] tracking-[0.25em] text-[#D6B36A]">
                  INTELLIGENCE NETWORK
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[#F4EBDD]">
                  Connected Data Visualization
                </h3>
              </div>
              <NeuralNetwork />
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="h-full">
              <div className="mb-4">
                <p className="text-[10px] tracking-[0.25em] text-[#D6B36A]">
                  AI ASSISTANCE
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[#F4EBDD]">
                  Meet Your AI Companion
                </h3>
              </div>
              <RobotVisual />
            </div>
          </Reveal>
        </div>

        {/* FEATURE CARDS */}
        <div className="mt-20">
          <Reveal direction="left">
            <div className="mb-9">
              <p className="mb-3 text-xs tracking-[0.25em] text-[#D6B36A]">
                INTELLIGENT CAPABILITIES
              </p>
              <h3 className="text-2xl font-semibold sm:text-3xl">
                A New Layer of{" "}
                <span className="text-[#D6B36A]">Intelligence.</span>
              </h3>
            </div>
          </Reveal>

          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.14, delayChildren: 0.1 },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-5 md:grid-cols-3"
          >
            <AIFeatureCard
              icon={BrainCircuit}
              number="01"
              title="AI Analysis"
              description="Present technical observations in a more structured and understandable format."
            />
            <AIFeatureCard
              icon={Network}
              number="02"
              title="Neural Intelligence"
              description="Explore a visual representation of connected data and intelligent systems."
            />
            <AIFeatureCard
              icon={Cpu}
              number="03"
              title="Smart Assistance"
              description="Make security learning more approachable with AI-assisted explanations."
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// HOME PAGE
export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const shieldY = useTransform(scrollY, [0, 800], [0, 120]);

  const smoothShieldY = useSpring(shieldY, {
    stiffness: 50,
    damping: 20,
  });

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#141015] font-sans text-[#F4EBDD] selection:bg-[#D6B36A] selection:text-[#17131A]">
      <ScrollProgress />
      <ParticleBackground />

      {/* HERO */}
      <section
        id="home"
        className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-5 pb-16 pt-24 lg:grid-cols-2 lg:px-8"
      >
        <div className="relative z-10">
          <Reveal direction="left">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D6B36A]/25 bg-[#D6B36A]/[0.07] px-4 py-2">
              <motion.span
                className="h-2 w-2 rounded-full bg-[#D6B36A]"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-[10px] tracking-[0.2em] text-[#E4C987]">
                THE DEVELOPER SECURITY SPACE
              </span>
            </div>
          </Reveal>

          <Reveal direction="left">
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Intelligence
              <br />
              Behind
              <br />
              <span className="bg-gradient-to-r from-[#D6B36A] via-[#F0D99F] to-[#A65D78] bg-clip-text text-transparent">
                Digital Security.
              </span>
            </h1>
          </Reveal>

          <Reveal direction="left">
            <p className="mt-7 max-w-xl text-base leading-8 text-[#B4A6AC] sm:text-lg">
              Understand your website's security posture with practical
              inspection tools, clear insights and developer-focused
              security checks.
            </p>
          </Reveal>

          <Reveal direction="left">
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#tools"
                className="group inline-flex items-center gap-3 rounded-full bg-[#D6B36A] px-7 py-4 text-sm font-semibold text-[#17131A] shadow-[0_0_30px_rgba(214,179,106,0.15)] transition-all hover:-translate-y-1 hover:bg-[#F0D99F]"
              >
                Explore Security Tools
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm text-[#F4EBDD] transition-all hover:border-[#D6B36A]/50 hover:text-[#D6B36A]"
              >
                Discover NOIR <ChevronRight size={17} />
              </a>
            </div>
          </Reveal>

          <Reveal direction="left">
            <div className="mt-12 flex flex-wrap gap-6 text-xs text-[#A99BA2]">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={15} className="text-[#D6B36A]" />
                Developer focused
              </span>
              <span className="flex items-center gap-2">
                <LockKeyhole size={15} className="text-[#D6B36A]" />
                Authorized testing
              </span>
            </div>
          </Reveal>
        </div>

        <motion.div
          className="relative z-10"
          style={{ y: reduceMotion ? 0 : smoothShieldY }}
        >
          <Reveal direction="right">
            <SecurityShield />
          </Reveal>
        </motion.div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D6B36A]/30 to-transparent" />
      </section>

      {/* STATS */}
      <section className="relative z-10 border-y border-white/[0.06] bg-[#1B151D]/80 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-12 md:grid-cols-4 lg:px-8">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} direction={index % 2 === 0 ? "left" : "right"}>
              <div className="text-center">
                <motion.h3
                  className="text-3xl font-semibold text-[#D6B36A] sm:text-4xl"
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                >
                  {stat.value}
                </motion.h3>
                <p className="mt-2 text-xs tracking-wider text-[#A99BA2] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="relative z-10 px-5 py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal direction="left">
            <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="mb-4 text-xs tracking-[0.3em] text-[#D6B36A]">
                  THE SECURITY TOOLKIT
                </p>
                <h2 className="text-4xl font-semibold sm:text-5xl">
                  Explore Our <span className="text-[#D6B36A]">Tools.</span>
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-7 text-[#A99BA2]">
                  A collection of practical utilities designed to help
                  developers understand and improve website security.
                </p>
              </div>
              <a
                href="/tools"
                className="inline-flex items-center gap-2 text-sm text-[#D6B36A] hover:gap-4"
              >
                View all tools <ArrowUpRight size={17} />
              </a>
            </div>
          </Reveal>

          <motion.div
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.13, delayChildren: 0.1 },
              },
            }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {tools.map((tool) => (
              <ToolCard key={tool.title} tool={tool} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* SECURITY VISIBILITY */}
      <section className="relative z-10 overflow-hidden border-y border-white/[0.06] bg-[#1B151D]/90 px-5 py-24 backdrop-blur-sm lg:px-8">
        <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-[#7E344D]/20 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <Reveal direction="left">
            <div>
              <p className="mb-4 text-xs tracking-[0.3em] text-[#D6B36A]">
                SECURITY VISIBILITY
              </p>
              <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
                See Beyond <br />
                <span className="text-[#D6B36A]">The Surface.</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-8 text-[#A99BA2]">
                Understand the visible security configuration of your
                website. Review certificates, headers, DNS settings and
                common security controls through a clear developer-focused
                interface.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Clear security configuration insights",
                  "Developer-friendly explanations",
                  "Practical improvement recommendations",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#D6B36A]" />
                    <span className="text-sm text-[#D4C7CC]">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="flex flex-col items-center gap-8 rounded-3xl border border-[#D6B36A]/15 bg-[#241C25]/80 p-8 backdrop-blur-xl sm:p-12">
              <Radar />
              <div className="text-center">
                <p className="text-lg font-semibold text-[#F4EBDD]">
                  Security Monitor
                </p>
                <p className="mt-2 text-xs text-[#A99BA2]">
                  Visual demonstration · Not a live scan
                </p>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#7E344D] via-[#D6B36A] to-[#F0D99F]"
                  animate={{ width: ["15%", "90%", "45%", "100%"] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* AI INTELLIGENCE */}
      <AIIntelligenceSection />

      {/* ABOUT */}
      <section id="about" className="relative z-10 px-5 py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal direction="left">
            <div>
              <p className="mb-4 text-xs tracking-[0.3em] text-[#D6B36A]">
                ABOUT NOIR
              </p>
              <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Security Should <br />
                Be <span className="text-[#D6B36A]">Understandable.</span>
              </h2>
              <p className="mt-6 text-sm leading-8 text-[#A99BA2]">
                NOIR Security Lab is designed around one simple idea:
                security information should be understandable and useful
                for developers.
              </p>
              <p className="mt-4 text-sm leading-8 text-[#A99BA2]">
                Whether you are learning web security or reviewing your
                own project, NOIR aims to make common security checks
                easier to explore.
              </p>
              <a
                href="#features"
                className="mt-8 inline-flex items-center gap-3 text-sm text-[#D6B36A] hover:gap-5"
              >
                Discover our approach <ArrowRight size={17} />
              </a>
            </div>
          </Reveal>

          <Reveal direction="right">
            <TerminalWindow />
          </Reveal>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative z-10 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="mb-14 text-center">
              <p className="mb-4 text-xs tracking-[0.3em] text-[#D6B36A]">
                WHY NOIR
              </p>
              <h2 className="text-4xl font-semibold sm:text-5xl">
                Built For <span className="text-[#D6B36A]">Developers.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Zap,
                title: "Simple Insights",
                desc: "Understand security checks without unnecessary complexity.",
              },
              {
                icon: ShieldCheck,
                title: "Security First",
                desc: "Focus on responsible security reviews and authorized testing.",
              },
              {
                icon: Sparkles,
                title: "Modern Experience",
                desc: "A clean, interactive workspace for exploring security concepts.",
              },
            ].map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Reveal
                  key={feature.title}
                  direction={index % 2 === 0 ? "left" : "right"}
                >
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="h-full rounded-2xl border border-white/[0.07] bg-[#241C25] p-8 transition-colors hover:border-[#D6B36A]/40"
                  >
                    <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D6B36A]/10">
                      <Icon size={24} className="text-[#D6B36A]" />
                    </div>
                    <h3 className="text-xl font-semibold">{feature.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-[#A99BA2]">
                      {feature.desc}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-5 py-24 lg:px-8">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-[#D6B36A]/25 bg-gradient-to-br from-[#3D2430] via-[#261B25] to-[#17131A] px-7 py-16 text-center shadow-[0_0_70px_rgba(214,179,106,0.08)] sm:px-16 sm:py-20">
            <motion.div
              className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#D6B36A]/10 blur-[90px]"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <div className="relative z-10">
              <p className="mb-5 text-xs tracking-[0.3em] text-[#E5C77E]">
                TAKE THE FIRST STEP
              </p>
              <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
                Make Security a Part <br />
                of Your <span className="text-[#D6B36A]">Workflow.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-[#C0B0B6]">
                Explore the tools, learn the fundamentals and make
                informed security decisions for your projects.
              </p>
              <a
                href="#tools"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D6B36A] px-8 py-4 text-sm font-semibold text-[#17131A] transition-all hover:-translate-y-1 hover:bg-[#F0D99F]"
              >
                Explore NOIR Tools <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

    
    </main>
  );
}
