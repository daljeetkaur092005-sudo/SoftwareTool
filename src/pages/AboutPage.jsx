
import React from "react";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  BrainCircuit,
  Network,
  LockKeyhole,
  Cpu,
  Eye,
  Target,
  Lightbulb,
  Globe,
  ScanSearch,
  Activity,
  Fingerprint,
  Database,
  Code2,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const images = {
  hero: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=85",

  mission:
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85",

  vision:
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1000&q=85",

  approach:
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85",

  technology:
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",

  security:
    "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1000&q=85",
};

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const SectionHeading = ({ eyebrow, title, description }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    className="mx-auto mb-14 max-w-3xl text-center"
  >
    <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-[#56CEFF]">
      {eyebrow}
    </p>

    <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
      {title}
    </h2>

    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
      {description}
    </p>
  </motion.div>
);

const AboutHero = () => {
  return (
    <section className="relative isolate overflow-hidden bg-[#031225] pt-32 pb-20 sm:pt-36 lg:pt-40 lg:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#0878B5]/20 blur-[130px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#16B9E8]/10 blur-[130px]" />

        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(86,206,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(86,206,255,0.25) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-[1380px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:px-14">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#56CEFF]/30 bg-[#0B2A46]/60 px-4 py-2 text-xs font-semibold tracking-wider text-[#72D9FF]">
              <Sparkles size={14} />
              ABOUT NOIR SECURITY LAB
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-[62px]"
          >
            Building a
            <span className="block text-[#56CEFF]">
              Smarter Digital
            </span>
            Future.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg"
          >
            We explore the possibilities of artificial intelligence and
            cybersecurity to create a more intelligent, secure, and connected
            digital world.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-4">
            <a
              href="#our-mission"
              className="inline-flex items-center gap-3 rounded-xl bg-[#56CEFF] px-6 py-3.5 text-sm font-bold text-[#031225] transition hover:bg-white"
            >
              Discover Our Story
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#our-approach"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#56CEFF] hover:text-[#56CEFF]"
            >
              Our Approach
              <ArrowRight size={17} />
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-5 border-t border-white/10 pt-7"
          >
            {[
              { icon: BrainCircuit, label: "AI Innovation" },
              { icon: ShieldCheck, label: "Digital Security" },
              { icon: Network, label: "Smart Technology" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2.5">
                <item.icon size={18} className="text-[#56CEFF]" />
                <span className="text-xs font-medium text-slate-300">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[32px] bg-[#168FC5]/10 blur-2xl" />

          <div className="relative overflow-hidden rounded-[28px] border border-[#56CEFF]/20 bg-[#0B2A46] p-2 shadow-2xl shadow-black/40">
            <img
              src={images.hero}
              alt="Digital world and connected technology"
              className="h-[350px] w-full rounded-[22px] object-cover sm:h-[460px]"
            />

            <div className="absolute inset-2 rounded-[22px] bg-gradient-to-t from-[#031225]/90 via-transparent to-transparent" />

            <div className="absolute bottom-7 left-7 right-7">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#56CEFF]">
                    Our Perspective
                  </p>
                  <h3 className="mt-2 text-2xl font-bold text-white">
                    Intelligence meets security.
                  </h3>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#56CEFF]/40 bg-[#0B2A46]/80 text-[#56CEFF]">
                  <BrainCircuit size={25} />
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -right-4 top-10 hidden items-center gap-3 rounded-xl border border-[#56CEFF]/20 bg-[#0B2A46]/95 px-4 py-3 shadow-xl sm:flex">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#56CEFF]/15 text-[#56CEFF]">
              <ShieldCheck size={20} />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Security First</p>
              <p className="mt-1 text-[10px] text-slate-400">
                Built around trust
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MissionVision = () => {
  const items = [
    {
      title: "Our Mission",
      description:
        "To make advanced technology easier to understand and explore. We aim to encourage responsible innovation through AI awareness, cybersecurity knowledge, and practical digital learning.",
      image: images.mission,
      icon: Target,
      label: "WHAT DRIVES US",
    },
    {
      title: "Our Vision",
      description:
        "A future where intelligent systems and secure digital experiences work together. We envision a technology landscape built on innovation, awareness, and responsible use.",
      image: images.vision,
      icon: Eye,
      label: "WHERE WE ARE GOING",
    },
  ];

  return (
    <section
      id="our-mission"
      className="bg-[#061A30] px-5 py-24 sm:px-8 lg:px-14"
    >
      <div className="mx-auto max-w-[1250px]">
        <SectionHeading
          eyebrow="Our Purpose"
          title="Driven by Innovation. Guided by Responsibility."
          description="Our purpose is rooted in making technology more understandable, accessible, and responsible."
        />

        <div className="grid gap-7 lg:grid-cols-2">
          {items.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="group overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#0B2A46]/65 transition duration-500 hover:-translate-y-2 hover:border-[#56CEFF]/40"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#061A30] via-[#061A30]/10 to-transparent" />

                <span className="absolute bottom-5 left-6 rounded-full border border-[#56CEFF]/30 bg-[#031225]/70 px-4 py-2 text-[10px] font-bold tracking-[0.2em] text-[#72D9FF] backdrop-blur-md">
                  {item.label}
                </span>
              </div>

              <div className="p-7 sm:p-9">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#56CEFF]/20 bg-[#56CEFF]/10 text-[#56CEFF]">
                  <item.icon size={23} />
                </div>

                <h3 className="text-2xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ValuesSection = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Exploring emerging technologies and new ways to solve digital challenges.",
    },
    {
      icon: ShieldCheck,
      title: "Responsibility",
      description:
        "Promoting ethical technology practices and responsible digital awareness.",
    },
    {
      icon: Eye,
      title: "Transparency",
      description:
        "Making complex technology easier to understand through clear information.",
    },
    {
      icon: Globe,
      title: "Accessibility",
      description:
        "Encouraging wider access to knowledge about AI and digital security.",
    },
  ];

  return (
    <section className="bg-[#031225] px-5 py-24 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1250px]">
        <SectionHeading
          eyebrow="What We Believe"
          title="The Principles Behind Everything We Do"
          description="Our values shape how we explore technology, share knowledge, and think about the digital future."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group rounded-2xl border border-white/[0.08] bg-[#0B2A46]/50 p-7 transition duration-300 hover:-translate-y-2 hover:border-[#56CEFF]/40 hover:bg-[#0B2A46]"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#56CEFF]/20 bg-[#56CEFF]/10 text-[#56CEFF] transition group-hover:bg-[#56CEFF] group-hover:text-[#031225]">
                <value.icon size={25} />
              </div>

              <h3 className="mt-7 text-xl font-bold text-white">
                {value.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                {value.description}
              </p>

              <div className="mt-7 h-px w-10 bg-[#56CEFF]/50 transition-all group-hover:w-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ApproachSection = () => {
  const points = [
    "Explore emerging AI and security technologies.",
    "Focus on practical knowledge and digital awareness.",
    "Encourage ethical and responsible technology use.",
    "Make complex concepts easier to understand.",
  ];

  return (
    <section
      id="our-approach"
      className="relative overflow-hidden bg-[#061A30] px-5 py-24 sm:px-8 lg:px-14"
    >
      <div className="absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#0878B5]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1250px] items-center gap-14 lg:grid-cols-2">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[25px] border border-[#56CEFF]/20">
            <img
              src={images.approach}
              alt="Modern digital infrastructure and server technology"
              className="h-[350px] w-full object-cover sm:h-[480px]"
            />
          </div>

          <div className="absolute -bottom-7 -right-3 rounded-2xl border border-[#56CEFF]/20 bg-[#0B2A46] p-5 shadow-xl sm:-right-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#56CEFF]/15 text-[#56CEFF]">
                <Network size={23} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">
                  Connected Thinking
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Technology with purpose
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#56CEFF]">
            How We Think
          </p>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            A Thoughtful Approach to a
            <span className="text-[#56CEFF]"> Digital World.</span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-slate-400 sm:text-base">
            Technology evolves every day. Our approach is to stay curious,
            understand the possibilities, and promote knowledge that helps
            people navigate an increasingly connected world.
          </p>

          <div className="mt-8 space-y-5">
            {points.map((point) => (
              <div key={point} className="flex items-start gap-3">
                <CheckCircle2
                  size={20}
                  className="mt-0.5 shrink-0 text-[#56CEFF]"
                />
                <p className="text-sm leading-6 text-slate-300">
                  {point}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#our-capabilities"
            className="mt-9 inline-flex items-center gap-3 text-sm font-bold text-[#56CEFF] transition hover:gap-5"
          >
            Explore Our Capabilities
            <ArrowRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

const CapabilitiesSection = () => {
  const capabilities = [
    {
      icon: BrainCircuit,
      title: "Artificial Intelligence",
      description:
        "Exploring intelligent systems, machine learning concepts, and the evolving possibilities of AI.",
    },
    {
      icon: ShieldCheck,
      title: "Cybersecurity Awareness",
      description:
        "Understanding digital risks, security principles, and ways to build safer online experiences.",
    },
    {
      icon: Database,
      title: "Digital Infrastructure",
      description:
        "Learning about the systems, networks, and technologies that power the connected world.",
    },
  ];

  return (
    <section
      id="our-capabilities"
      className="bg-[#031225] px-5 py-24 sm:px-8 lg:px-14"
    >
      <div className="mx-auto max-w-[1250px]">
        <SectionHeading
          eyebrow="What We Explore"
          title="At the Intersection of AI and Security"
          description="We bring attention to the technologies shaping tomorrow and the knowledge needed to understand them."
        />

        <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative min-h-[400px] overflow-hidden rounded-[25px] border border-white/10"
          >
            <img
              src={images.technology}
              alt="Technology and digital innovation"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#031225] via-[#031225]/45 to-transparent" />

            <div className="absolute bottom-8 left-7 right-7 sm:left-9 sm:right-9">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#56CEFF]">
                Technology in Focus
              </span>
              <h3 className="mt-3 max-w-md text-3xl font-bold text-white sm:text-4xl">
                Understanding what powers the future.
              </h3>
              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-300">
                From intelligent systems to digital infrastructure, we focus
                on the ideas transforming modern technology.
              </p>
            </div>
          </motion.div>

          <div className="space-y-5">
            {capabilities.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex gap-5 rounded-2xl border border-white/[0.08] bg-[#0B2A46]/60 p-6 transition hover:border-[#56CEFF]/40"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#56CEFF]/10 text-[#56CEFF]">
                  <item.icon size={23} />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const AboutCTA = () => {
  return (
    <section className="bg-[#061A30] px-5 py-24 sm:px-8 lg:px-14">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative mx-auto max-w-[1250px] overflow-hidden rounded-[28px] border border-[#56CEFF]/25 bg-[#0B2A46] px-7 py-16 text-center sm:px-12 lg:py-20"
      >
        <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full bg-[#56CEFF]/10 blur-[90px]" />
        <div className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-[#0878B5]/20 blur-[90px]" />

        <div className="relative">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#56CEFF]/30 bg-[#56CEFF]/10 text-[#56CEFF]">
            <Fingerprint size={27} />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#56CEFF]">
            The Future Is Intelligent
          </p>

          <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Let's Explore the Future of Technology Together.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Discover new perspectives on artificial intelligence,
            cybersecurity, and the digital world.
          </p>

          <a
            href="/tools"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-[#56CEFF] px-7 py-4 text-sm font-bold text-[#031225] transition hover:bg-white"
          >
            Explore Our Tools
            <ArrowUpRight size={18} />
          </a>
        </div>
      </motion.div>
    </section>
  );
};

const AboutPage = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#031225] font-sans">
      <AboutHero />
      <MissionVision />
      <ValuesSection />
      <ApproachSection />
      <CapabilitiesSection />
      <AboutCTA />
    </main>
  );
};

export default AboutPage;
