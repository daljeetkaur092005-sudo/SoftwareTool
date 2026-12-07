
import React, { useMemo, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ShieldCheck,
  BrainCircuit,
  Zap,
  Users,
  LockKeyhole,
  Globe,
  Layers,
  Server,
  ArrowRight,
  ArrowUpRight,
  Search,
  Activity,
  Code2,
  Network,
  Cpu,
  ScanSearch,
  Radar,
  Sparkles,
  X,
  CircleCheck,
  Terminal,
  Bot,
  Workflow,
} from "lucide-react";

/* ---------------------------------------
   THEME
--------------------------------------- */

const theme = {
  background: "#031225",
  surface: "#081D35",
  card: "#0A2543",
  blue: "#42C5FF",
  lightBlue: "#8ADFFF",
  border: "#1B527D",
};

const images = {
  hero: "https://images.unsplash.com/photo-1756908992154-c8a89f5e517f?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  technology:
    "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=1400&q=90",
  neural:
    "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1000&q=90",
  digital:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1000&q=90",
  robot:
    "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1000&q=90",
  cybersecurity:
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=90",
};

/* ---------------------------------------
   ANIMATION HELPERS
--------------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ---------------------------------------
   BACKGROUND EFFECTS
--------------------------------------- */

function Particles({ count = 35 }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {Array.from({ length: count }).map((_, index) => (
        <motion.span
          key={index}
          className="absolute h-1 w-1 rounded-full bg-[#55CEFF]"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 53) % 100}%`,
          }}
          animate={
            reduceMotion
              ? {}
              : {
                  opacity: [0.15, 0.8, 0.15],
                  scale: [0.7, 1.5, 0.7],
                  y: [0, -18, 0],
                }
          }
          transition={{
            duration: 3 + (index % 4),
            repeat: Infinity,
            delay: index * 0.08,
          }}
        />
      ))}
    </div>
  );
}

function GridBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.08]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(73,177,255,.35) 1px, transparent 1px), linear-gradient(90deg, rgba(73,177,255,.35) 1px, transparent 1px)",
        backgroundSize: "58px 58px",
        maskImage: "linear-gradient(to bottom, black, transparent 95%)",
      }}
    />
  );
}

function GlowOrb({ className = "" }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full bg-[#087DFF]/20 blur-[110px] ${className}`}
    />
  );
}

function GlassBadge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[#4BBFFF]/30 bg-[#0B3153]/65 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#75D9FF] shadow-[0_0_25px_rgba(32,153,255,0.08)] backdrop-blur-xl">
      {children}
    </div>
  );
}

/* ---------------------------------------
   SECTION HEADING
--------------------------------------- */

function SectionHeading({ label, title, highlight, description }) {
  return (
    <Reveal className="mb-12 text-center">
      <div className="mb-4 inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#49C9FF]">
        <span className="h-px w-8 bg-[#49C9FF]" />
        {label}
        <span className="h-px w-8 bg-[#49C9FF]" />
      </div>

      <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[43px]">
        {title}{" "}
        <span className="text-[#42C5FF]">{highlight}</span>
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400">
        {description}
      </p>
    </Reveal>
  );
}

/* ---------------------------------------
   HERO VISUAL
--------------------------------------- */

function AIHeroVisual() {
  const reduceMotion = useReducedMotion();

  return (
  <div className="relative z-10 mx-auto grid min-h-[680px] max-w-[1380px] items-center gap-8 px-5 pb-14 pt-40 sm:px-8 sm:pb-16 sm:pt-44 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6 lg:px-14 lg:pt-36 lg:pb-24">
      <motion.div
        className="absolute h-[65%] w-[65%] rounded-full bg-[#087DFF]/25 blur-[100px]"
        animate={
          reduceMotion
            ? {}
            : {
                scale: [0.85, 1.12, 0.85],
                opacity: [0.3, 0.7, 0.3],
              }
        }
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.88 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="relative z-10 h-[300px] w-[300px] sm:h-[430px] sm:w-[430px]"
      >
        <div className="absolute inset-0 rounded-full border border-[#45BFFF]/30 shadow-[0_0_70px_rgba(0,153,255,0.12)]" />

        <div className="absolute inset-[6%] rounded-full border border-dashed border-[#45BFFF]/30" />

        <div className="absolute inset-[13%] overflow-hidden rounded-full border border-[#59CFFF]/50 bg-[#092441] shadow-[0_0_55px_rgba(0,153,255,0.22)]">
          <img
            src={images.hero}
            alt="Artificial intelligence and neural network visualization"
            className="h-full w-full scale-110 object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#03152B]/70 via-transparent to-[#0B4A7C]/20" />
        </div>

        <motion.div
          className="absolute inset-[-7%] rounded-full border border-[#49BFFF]/25"
          animate={reduceMotion ? {} : { rotate: 360 }}
          transition={{
            duration: 32,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span className="absolute left-1/2 top-0 h-3 w-3 rounded-full bg-[#7BE4FF] shadow-[0_0_22px_#36C5FF]" />
        </motion.div>

        <motion.div
          className="absolute inset-[18%] rounded-full border border-[#49BFFF]/20"
          animate={reduceMotion ? {} : { rotate: -360 }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span className="absolute bottom-4 left-2 h-2 w-2 rounded-full bg-[#51C9FF]" />
        </motion.div>
      </motion.div>

      {/* AI Analysis Card */}
      <motion.div
        animate={reduceMotion ? {} : { y: [0, -12, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute left-0 top-[14%] z-20 hidden w-[185px] rounded-2xl border border-[#56C5FF]/35 bg-[#0A2543]/80 p-4 shadow-2xl backdrop-blur-2xl sm:block"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#69D8FF]">
            <Activity size={15} />
            <span className="text-[9px] font-bold tracking-widest">
              AI ANALYSIS
            </span>
          </div>
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>

        <div className="mt-5 flex h-12 items-end gap-1.5">
          {[18, 28, 22, 42, 30, 48, 36, 52, 39].map((height, index) => (
            <motion.span
              key={index}
              className="flex-1 rounded-t-sm bg-gradient-to-t from-[#1689DC] to-[#6FE0FF]"
              animate={
                reduceMotion ? {} : { height: [height, height + 12, height] }
              }
              transition={{
                duration: 1.7,
                repeat: Infinity,
                delay: index * 0.12,
              }}
              style={{ height }}
            />
          ))}
        </div>

        <p className="mt-3 text-[9px] text-slate-400">
          Intelligent data processing
        </p>
      </motion.div>

      {/* Security Card */}
      <motion.div
        animate={reduceMotion ? {} : { y: [0, 12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity }}
        className="absolute right-0 top-[27%] z-20 hidden w-[175px] rounded-2xl border border-[#56C5FF]/35 bg-[#0A2543]/80 p-4 shadow-2xl backdrop-blur-2xl sm:block"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#52C7FF]/30 bg-[#0D416A]/70 text-[#62D7FF]">
          <ShieldCheck size={22} />
        </div>

        <p className="mt-3 text-xs font-bold text-white">AI Security</p>
        <p className="mt-1 text-[9px] leading-5 text-slate-400">
          Smarter digital protection
        </p>
      </motion.div>

      {/* Floating Labels */}
      <motion.div
        animate={reduceMotion ? {} : { y: [0, -9, 0] }}
        transition={{ duration: 3.5, repeat: Infinity }}
        className="absolute bottom-[7%] left-[5%] z-20 flex items-center gap-3 rounded-xl border border-[#54C9FF]/30 bg-[#092442]/90 px-4 py-3 shadow-xl backdrop-blur-xl"
      >
        <Network size={19} className="text-[#58D0FF]" />
        <span className="text-[9px] font-bold text-slate-200">
          Neural Network
        </span>
      </motion.div>

      <motion.div
        animate={reduceMotion ? {} : { y: [0, 9, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute bottom-[5%] right-[3%] z-20 flex items-center gap-3 rounded-xl border border-[#54C9FF]/30 bg-[#092442]/90 px-4 py-3 shadow-xl backdrop-blur-xl"
      >
        <Cpu size={19} className="text-[#58D0FF]" />
        <span className="text-[9px] font-bold text-slate-200">
          Smart Systems
        </span>
      </motion.div>
    </div>
  );
}

/* ---------------------------------------
   TOOL DATA
--------------------------------------- */

const tools = [
  {
    id: 1,
    name: "SSL Certificate",
    category: "Website Security",
    description: "Review SSL certificate information and expiration dates.",
    icon: LockKeyhole,
    tag: "SECURITY",
  },
  {
    id: 2,
    name: "DNS Analyzer",
    category: "Network",
    description: "Explore DNS records and domain configuration.",
    icon: Globe,
    tag: "NETWORK",
  },
  {
    id: 3,
    name: "HTTP Headers",
    category: "Website Security",
    description: "Understand website security headers and policies.",
    icon: Layers,
    tag: "ANALYSIS",
  },
  {
    id: 4,
    name: "Port Scanner",
    category: "Network",
    description: "Review network services in authorized environments.",
    icon: Server,
    tag: "NETWORK",
  },
  {
    id: 5,
    name: "AI Security Assistant",
    category: "AI Tools",
    description: "Explore AI-powered security guidance and insights.",
    icon: BrainCircuit,
    tag: "AI POWERED",
  },
  {
    id: 6,
    name: "Website Analyzer",
    category: "Website Security",
    description: "Review website configuration and security indicators.",
    icon: ScanSearch,
    tag: "ANALYSIS",
  },
  {
    id: 7,
    name: "IP Information",
    category: "Network",
    description: "Understand public IP and network information.",
    icon: Radar,
    tag: "NETWORK",
  },
  {
    id: 8,
    name: "Code Analyzer",
    category: "AI Tools",
    description: "Explore code quality and security concepts.",
    icon: Code2,
    tag: "AI POWERED",
  },
];

const categories = [
  "All Tools",
  "Website Security",
  "Network",
  "AI Tools",
];

/* ---------------------------------------
   TOOL CARD
--------------------------------------- */

function ToolCard({ tool, index, onSelect, selected }) {
  const Icon = tool.icon;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: index * 0.04 }}
      whileHover={{ y: -7 }}
      className={`group relative isolate overflow-hidden rounded-[22px] border bg-[#0A2340]/70 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.15)] backdrop-blur-xl transition-all duration-300 ${
        selected
          ? "border-[#54D0FF] shadow-[0_0_30px_rgba(42,177,255,0.16)]"
          : "border-[#24547B]/70 hover:border-[#43BFFF]/70 hover:shadow-[0_0_35px_rgba(42,177,255,0.13)]"
      }`}
    >
      <div className="absolute -right-14 -top-14 -z-10 h-36 w-36 rounded-full bg-[#087DFF]/15 blur-3xl transition group-hover:bg-[#087DFF]/30" />

      <div className="flex items-center justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#4ABEFF]/25 bg-gradient-to-br from-[#104C79] to-[#0B2C4C] text-[#6DD9FF] transition group-hover:scale-105 group-hover:text-white">
          <Icon size={25} />
        </div>

        <span className="rounded-full border border-[#2B719C]/50 bg-[#0B3454]/70 px-3 py-1.5 text-[8px] font-extrabold tracking-wider text-[#72D8FF]">
          {tool.tag}
        </span>
      </div>

      <h3 className="mt-6 text-[15px] font-bold text-white">
        {tool.name}
      </h3>

      <p className="mt-2 min-h-[42px] text-xs leading-6 text-slate-400">
        {tool.description}
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
        <span className="text-[10px] font-medium text-slate-500">
          {tool.category}
        </span>

        <button
          type="button"
          onClick={() => onSelect(tool)}
          aria-label={`View ${tool.name}`}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3C83AD] bg-[#0B2C4B]/70 text-[#73D8FF] transition hover:border-[#4CCBFF] hover:bg-[#168DCB] hover:text-white"
        >
          <ArrowUpRight size={17} />
        </button>
      </div>
    </motion.article>
  );
}

/* ---------------------------------------
   TOOLS SECTION
--------------------------------------- */

function ToolsSection() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Tools");
  const [selectedTool, setSelectedTool] = useState(null);

  const filteredTools = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tools.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(query) ||
        tool.description.toLowerCase().includes(query) ||
        tool.category.toLowerCase().includes(query) ||
        tool.tag.toLowerCase().includes(query);

      const matchesCategory =
        activeCategory === "All Tools" ||
        tool.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <section
      id="tools"
      className="relative scroll-mt-24 overflow-hidden bg-[#06182D] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <GridBackground />
      <GlowOrb className="-left-40 top-20 h-80 w-80" />
      <GlowOrb className="-right-40 bottom-0 h-96 w-96" />

      <div className="relative mx-auto max-w-[1280px]">
        <SectionHeading
          label="Explore Our Intelligence"
          title="Powerful AI"
          highlight="Tools"
          description="Discover a smarter collection of digital tools designed to help you explore, understand and improve your security environment."
        />

        <Reveal className="mx-auto mb-10 max-w-[850px]">
          <div className="rounded-2xl border border-[#28618A]/70 bg-[#0A2745]/60 p-4 shadow-xl backdrop-blur-2xl sm:p-5">
            <div className="relative">
              <Search
                size={19}
                className="absolute left-5 top-1/2 -translate-y-1/2 text-[#56CCFF]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setSelectedTool(null);
                }}
                placeholder="Search AI tools, security, network..."
                className="h-[56px] w-full rounded-xl border border-[#28618A]/70 bg-[#061A30]/80 pl-14 pr-12 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#4CCBFF] focus:ring-4 focus:ring-[#36BFFF]/10"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    setSelectedTool(null);
                  }}
                  className={`rounded-full border px-4 py-2.5 text-[10px] font-bold transition ${
                    activeCategory === category
                      ? "border-[#49C8FF] bg-gradient-to-r from-[#36B9F4] to-[#68D7FF] text-[#04182D]"
                      : "border-[#285B80] bg-[#0B2A47]/70 text-slate-400 hover:border-[#4CCBFF] hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mb-5 flex items-center justify-between">
          <p className="text-xs text-slate-400">
            Showing{" "}
            <span className="font-bold text-[#5DD1FF]">
              {filteredTools.length}
            </span>{" "}
            tools
          </p>

          {(search || activeCategory !== "All Tools") && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All Tools");
                setSelectedTool(null);
              }}
              className="text-[10px] font-bold text-[#5BCFFF] hover:text-white"
            >
              Clear filters
            </button>
          )}
        </div>

        <motion.div
          layout
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool, index) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                index={index}
                selected={selectedTool?.id === tool.id}
                onSelect={setSelectedTool}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredTools.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#28618A] bg-[#0A2745]/60 px-5 py-16 text-center">
            <Search size={36} className="mx-auto text-[#54CCFF]" />

            <h3 className="mt-5 text-lg font-bold text-white">
              No matching tools found
            </h3>

            <p className="mt-2 text-xs text-slate-400">
              Try another keyword or choose a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("All Tools");
              }}
              className="mt-6 rounded-full bg-[#49C8FF] px-6 py-3 text-xs font-bold text-[#04182D]"
            >
              View All Tools
            </button>
          </div>
        )}

        <AnimatePresence>
          {selectedTool && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-[#3B9ACB]/60 bg-[#0A2C4B]/70 p-6 backdrop-blur-2xl sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#4BC8FF]/30 bg-[#0C426B] text-[#65D8FF]">
                  <selectedTool.icon size={23} />
                </div>

                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#5CD2FF]">
                    Selected Tool
                  </p>

                  <h3 className="mt-1 text-base font-bold text-white">
                    {selectedTool.name}
                  </h3>

                  <p className="mt-1 text-xs leading-6 text-slate-400">
                    {selectedTool.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTool(null)}
                className="flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#4B91B9] px-5 py-3 text-xs font-bold text-white hover:bg-[#168DCB]"
              >
                Close <X size={15} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------------------------------------
   AI TECHNOLOGY SECTION
--------------------------------------- */

function AITechnologySection() {
  const features = [
    {
      number: "01",
      title: "Neural Intelligence",
      description:
        "Explore how connected neural systems process information and identify patterns.",
      icon: BrainCircuit,
    },
    {
      number: "02",
      title: "Intelligent Automation",
      description:
        "Discover smarter workflows that simplify complex digital processes.",
      icon: Workflow,
    },
    {
      number: "03",
      title: "Predictive Insights",
      description:
        "Understand data patterns and turn information into useful insights.",
      icon: Activity,
    },
  ];

  return (
    <section
      id="ai-technology"
      className="relative scroll-mt-24 overflow-hidden bg-[#071C34] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <GridBackground />
      <GlowOrb className="right-[-150px] top-20 h-[450px] w-[450px]" />

      <div className="relative mx-auto max-w-[1280px]">
        <SectionHeading
          label="Next Generation Technology"
          title="Explore the Power of"
          highlight="AI"
          description="A closer look at the intelligence, automation and technology shaping the next generation of digital experiences."
        />

        <div className="grid items-stretch gap-7 lg:grid-cols-[1.05fr_0.95fr]">
          <Reveal className="group relative min-h-[420px] overflow-hidden rounded-[28px] border border-[#28618A]/70 bg-[#0A2543] shadow-2xl">
            <img
              src={images.technology}
              alt="Immersive futuristic digital technology"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#03152B] via-[#041A30]/35 to-transparent" />

            <div className="absolute left-6 top-6">
              <GlassBadge>
                <Sparkles size={13} />
                Future Technology
              </GlassBadge>
            </div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute right-5 top-24 hidden w-44 rounded-2xl border border-white/20 bg-[#0A2543]/65 p-4 backdrop-blur-2xl sm:block"
            >
              <div className="flex items-center gap-2 text-[#68D8FF]">
                <Cpu size={16} />
                <span className="text-[9px] font-bold tracking-widest">
                  AI CORE
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {[80, 58, 92].map((width, index) => (
                  <div
                    key={index}
                    className="h-1.5 overflow-hidden rounded-full bg-white/10"
                  >
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#168FD9] to-[#6DE0FF]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${width}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.2 }}
                    />
                  </div>
                ))}
              </div>

              <p className="mt-3 text-[9px] text-slate-400">
                Intelligent systems
              </p>
            </motion.div>

            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-9">
              <div className="mb-3 flex items-center gap-2 text-[#67D8FF]">
                <BrainCircuit size={19} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                  Artificial Intelligence
                </span>
              </div>

              <h3 className="max-w-lg text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                Intelligence that
                <br />
                moves technology forward.
              </h3>

              <p className="mt-3 max-w-md text-xs leading-6 text-slate-300">
                Discover the connection between intelligent systems,
                digital innovation and modern technology.
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <Reveal key={feature.number} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="group flex h-full items-start gap-5 rounded-2xl border border-[#24577D]/70 bg-[#0B2847]/65 p-6 backdrop-blur-xl transition hover:border-[#4AC8FF]/60 hover:bg-[#0C3154]/75"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#42BFFF]/25 bg-[#0E416A]/70 text-[#65D6FF] group-hover:bg-[#168DCB] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 text-[9px] font-bold tracking-widest text-[#4FCBFF]">
                        {feature.number} / TECHNOLOGY
                      </div>

                      <h3 className="text-base font-bold text-white">
                        {feature.title}
                      </h3>

                      <p className="mt-2 text-xs leading-6 text-slate-400">
                        {feature.description}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-[#56CFFF] transition group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------
   IMAGE GALLERY
--------------------------------------- */

function AIVisualGallery() {
  const gallery = [
    {
      title: "Neural Networks",
      category: "AI SYSTEMS",
      image: images.neural,
      icon: Network,
    },
    {
      title: "Digital Intelligence",
      category: "FUTURE TECH",
      image: images.digital,
      icon: Globe,
    },
    {
      title: "Robotic Innovation",
      category: "ROBOTICS",
      image: images.robot,
      icon: Bot,
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#041629] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
      <GlowOrb className="-left-40 top-20 h-96 w-96" />

      <div className="relative mx-auto max-w-[1280px]">
        <SectionHeading
          label="Technology Gallery"
          title="A Glimpse Into"
          highlight="Tomorrow"
          description="Explore the visual world of artificial intelligence, connected systems and emerging digital technology."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {gallery.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.12}>
                <motion.article
                  whileHover={{ y: -8 }}
                  className="group relative h-[320px] overflow-hidden rounded-[24px] border border-[#28618A]/65 bg-[#0A2543] shadow-xl sm:h-[350px]"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-110 group-hover:opacity-95"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#031326] via-[#061A30]/10 to-transparent" />

                  <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-[#082B4B]/65 text-[#73DCFF] backdrop-blur-xl">
                    <Icon size={21} />
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-[9px] font-bold tracking-[0.22em] text-[#62D5FF]">
                      {item.category}
                    </p>

                    <div className="mt-2 flex items-center justify-between">
                      <h3 className="text-lg font-extrabold text-white">
                        {item.title}
                      </h3>

                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-xl transition group-hover:bg-[#42BFFF] group-hover:text-[#041326]">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------
   ABOUT SECTION
--------------------------------------- */

function AboutSection() {
  const points = [
    "AI-Powered Analysis",
    "Modern Digital Tools",
    "Developer Focused",
    "Accessible Technology",
  ];

  return (
    <section
      id="about"
      className="relative scroll-mt-24 overflow-hidden bg-[#071C34] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <GridBackground />
      <GlowOrb className="-left-36 top-20 h-96 w-96" />

      <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal className="relative">
          <div className="absolute inset-[-20px] rounded-[35px] bg-[#087DFF]/15 blur-[60px]" />

          <div className="relative overflow-hidden rounded-[28px] border border-[#2E78A4]/60 bg-[#0A2543] p-2 shadow-2xl">
            <div className="relative h-[350px] overflow-hidden rounded-[21px] sm:h-[460px]">
              <img
                src={images.cybersecurity}
                alt="Modern cybersecurity technology"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#04172D]/90 via-transparent to-[#082544]/10" />

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/20 bg-[#082644]/75 p-4 backdrop-blur-2xl sm:bottom-7 sm:left-7 sm:right-7"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#5ACFFF]/30 bg-[#0B4770]/80 text-[#69D8FF]">
                    <BrainCircuit size={23} />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-white">
                      Intelligent Technology
                    </p>
                    <p className="mt-1 text-[9px] text-slate-300">
                      Innovation for a smarter digital world
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <GlassBadge>
            <Sparkles size={13} />
            About NOIR
          </GlassBadge>

          <h2 className="mt-6 text-3xl font-extrabold leading-[1.15] text-white sm:text-4xl lg:text-[46px]">
            Smarter Security.
            <br />
            Powered by <span className="text-[#48C9FF]">AI.</span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-400">
            INFO TECH FLY brings together artificial intelligence, modern
            cybersecurity concepts and digital tools in one place.
            Our goal is to make technology easier to explore and
            understand through a smarter digital experience.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {points.map((point) => (
              <div key={point} className="flex items-center gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#328BB8]/60 bg-[#0B3455] text-[#61D3FF]">
                  <CircleCheck size={16} />
                </div>

                <span className="text-xs font-semibold text-slate-300">
                  {point}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#tools"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#3BBFFF] to-[#83D8FF] px-7 py-3.5 text-xs font-extrabold text-[#04172D] shadow-[0_0_25px_rgba(56,197,255,0.15)] transition hover:-translate-y-1"
          >
            Explore Our Tools
            <ArrowRight size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------
   CTA SECTION
--------------------------------------- */

function CTASection() {
  return (
    <section className="bg-[#06182D] px-5 pb-20 pt-8 sm:px-8 lg:px-12 lg:pb-24">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[26px] border border-[#3286B7]/70 bg-[#082B4A] shadow-2xl">
        <img
          src={images.digital}
          alt="Global digital network"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#04172D] via-[#062746]/90 to-[#07385D]/60" />

        <Particles count={24} />

        <div className="relative z-10 flex flex-col items-start justify-between gap-8 px-7 py-10 sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:px-14 lg:py-14">
          <div className="max-w-2xl">
            <GlassBadge>
              <Zap size={13} />
              Build The Future
            </GlassBadge>

            <h2 className="mt-5 text-2xl font-extrabold leading-tight text-white sm:text-3xl">
              Be a part of the future of
              <span className="text-[#56D0FF]"> AI & Cyber Security.</span>
            </h2>

            <p className="mt-3 text-xs leading-6 text-slate-300 sm:text-sm">
              Explore, learn and discover a smarter digital world with INFO TECH FLY.
            </p>
          </div>

          <a
            href="#tools"
            className="group flex shrink-0 items-center gap-3 rounded-full bg-[#54CCFF] px-7 py-4 text-xs font-extrabold text-[#04172D] shadow-[0_0_30px_rgba(66,197,255,0.2)] transition hover:-translate-y-1 hover:bg-white"
          >
            Get Started
            <ArrowRight
              size={16}
              className="transition group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------
   FOOTER
--------------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-[#1B4568] bg-[#031225] px-5 py-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <a href="#" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#4BBFFF]/60 bg-[#0A2A49] text-[#61D4FF]">
              <ShieldCheck size={27} />
            </div>

            <div>
              <p className="text-2xl font-extrabold tracking-[0.13em] text-white">
                INFO TECH FLY
              </p>
              <p className="mt-1 text-[9px] tracking-wide text-slate-500">
                Secure. Smarter. Together.
              </p>
            </div>
          </a>

          <div className="flex flex-wrap justify-center gap-x-7 gap-y-3 text-[10px] font-semibold text-slate-400">
            <a href="#" className="transition hover:text-[#58D0FF]">
              Home
            </a>
            <a href="#tools" className="transition hover:text-[#58D0FF]">
              Tools
            </a>
            <a href="#about" className="transition hover:text-[#58D0FF]">
              About
            </a>
            <a href="#ai-technology" className="transition hover:text-[#58D0FF]">
              AI Technology
            </a>
            <a href="mailto:contact@.com" className="transition hover:text-[#58D0FF]">
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            {[Code2, Globe, Terminal].map((Icon, index) => (
              <a
                key={index}
                href={index === 2 ? "mailto:contact@.com" : "#"}
                aria-label={["Code", "Website", "Email"][index]}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#285578] bg-[#09233E] text-slate-400 transition hover:border-[#4BCBFF] hover:bg-[#0D426B] hover:text-white"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-9 border-t border-white/[0.08] pt-6 text-center">
          <p className="text-[10px] text-slate-500">
            © {new Date().getFullYear()} INFO TECH FLY. All rights reserved.
          </p>

          <p className="mt-2 text-[10px] text-slate-600">
            Built for a smarter and safer digital world.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------------
   MAIN HOMEPAGE
--------------------------------------- */

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#041326] font-sans text-white selection:bg-[#42C5FF]/30 selection:text-white">

      {/* HERO */}
      <section
        id="home"
        className="relative isolate scroll-mt-24 overflow-hidden border-b border-[#17436A]/60 bg-[#031225]"
      >
        <GridBackground />
        <Particles count={45} />

        <GlowOrb className="right-[5%] top-[10%] h-[500px] w-[500px]" />
        <GlowOrb className="-left-48 bottom-[-100px] h-[400px] w-[400px]" />

        {/* Navbar clearance: fixed navbar ke neeche content start hoga */}
        <div className="relative z-10 mx-auto grid min-h-[680px] max-w-[1380px] items-center gap-8 px-5 pb-14 pt-32 sm:px-8 sm:pb-16 sm:pt-36 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6 lg:px-14 lg:py-24">

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-20"
          >
            <GlassBadge>
              <Sparkles size={13} />
              AI-Powered Security Platform
            </GlassBadge>

            <h1 className="mt-7 text-[64px] font-black leading-[0.95] tracking-[-0.065em] text-white sm:text-[82px] lg:text-[100px]">
              AI TOOLS
            </h1>

            <h2 className="mt-5 max-w-[620px] text-[30px] font-extrabold leading-[1.12] tracking-tight text-slate-100 sm:text-[42px] lg:text-[49px]">
              Artificial Intelligence
              <br />
              for a{" "}
              <span className="bg-gradient-to-r from-[#37BFFF] via-[#82E1FF] to-[#3B9EFF] bg-clip-text text-transparent">
                Safer Web.
              </span>
            </h2>

            <p className="mt-6 max-w-[490px] text-sm leading-8 text-slate-400">
              Explore. Analyze. Secure. Discover the possibilities of
              artificial intelligence and modern cybersecurity tools
              with NOIR.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#tools"
                className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-[#3CBFFF] to-[#79D9FF] px-7 py-4 text-xs font-extrabold text-[#03172C] shadow-[0_0_30px_rgba(66,197,255,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(66,197,255,0.35)]"
              >
                Explore Tools
                <ArrowRight
                  size={16}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <a
                href="#ai-technology"
                className="flex items-center gap-3 rounded-full border border-[#4D9AC3]/70 bg-[#0A2744]/50 px-7 py-4 text-xs font-bold text-white backdrop-blur-xl transition hover:border-[#5CCEFF] hover:bg-[#0D3558]/70"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#51C9FF] text-[#65D5FF]">
                  <ArrowRight size={12} />
                </span>
                Discover AI
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.08] pt-6">
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck size={15} className="text-[#54D0FF]" />
                Security Focused
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <BrainCircuit size={15} className="text-[#54D0FF]" />
                AI Inspired
              </div>

              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <Zap size={15} className="text-[#54D0FF]" />
                Modern Technology
              </div>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <AIHeroVisual />
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative z-20 mx-auto max-w-[1300px] px-5 pt-8 sm:px-8 sm:pt-10 lg:px-12">
        <Reveal>
          <div className="grid grid-cols-2 overflow-hidden rounded-[22px] border border-[#28618A]/70 bg-[#0A2543]/80 shadow-[0_20px_55px_rgba(0,0,0,0.22)] backdrop-blur-2xl md:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                value: "8+",
                label: "Security Tools",
              },
              {
                icon: BrainCircuit,
                value: "AI",
                label: "Intelligent Systems",
              },
              {
                icon: Zap,
                value: "24/7",
                label: "Digital Access",
              },
              {
                icon: Users,
                value: "Explore",
                label: "Technology Together",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className={`flex items-center justify-center gap-3 px-3 py-7 sm:gap-4 sm:py-8 ${
                    index % 2 === 0 ? "border-r border-white/[0.08]" : ""
                  } ${
                    index < 2 ? "border-b border-white/[0.08] md:border-b-0" : ""
                  } ${
                    index === 1 ? "md:border-r md:border-white/[0.08]" : ""
                  }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3D9DCA]/30 bg-[#0B3558]/80 text-[#5BD0FF] sm:h-12 sm:w-12">
                    <Icon size={23} />
                  </div>

                  <div>
                    <p className="text-xl font-extrabold text-white sm:text-2xl">
                      {item.value}
                    </p>

                    <p className="mt-1 text-[9px] leading-4 text-slate-400 sm:text-[10px]">
                      {item.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* TOOLS */}
      <ToolsSection />

      {/* AI TECHNOLOGY */}
      <AITechnologySection />

      {/* VISUAL GALLERY */}
      <AIVisualGallery />

      {/* ABOUT */}
      <AboutSection />

      {/* CTA */}
      <CTASection />

      {/* FOOTER */}
      
    </main>
  );
}
