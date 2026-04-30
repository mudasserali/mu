"use client";
import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import ArtBlock from "./components/ArtBlock";
import CaseModal, { CaseStudy } from "./components/CaseModal";
import ContactSection from "./components/ContactSection";

const CASES: CaseStudy[] = [
  {
    title: "Artist Rollout",
    desc: "End-to-end campaign architecture for emerging talent",
    tag: "01 / CAMPAIGN",
    variant: 0,
    details:
      "We partner with emerging artists from zero to launch — building the visual world, rollout calendar, content strategy, and platform infrastructure needed to break through. Every touchpoint is designed as a system, not a one-off.",
    outcomes: [
      "Full brand identity and visual language defined in week one",
      "Multi-platform content engine producing 30+ assets per drop",
      "First release achieving 200K+ streams in 72 hours",
      "Press and playlist placements secured ahead of launch",
    ],
  },
  {
    title: "Label System",
    desc: "Scalable content + release infrastructure",
    tag: "02 / INFRASTRUCTURE",
    variant: 1,
    details:
      "Independent labels move fast and need systems that scale without friction. We build the release infrastructure — templates, workflows, asset pipelines, and distribution logic — so your team can execute at volume without chaos.",
    outcomes: [
      "Release pipeline cut from 6 weeks to 10 days",
      "Unified design system across 12 artist rosters",
      "Automated asset delivery reducing manual hours by 60%",
      "Consistent brand presence across 8 platforms simultaneously",
    ],
  },
  {
    title: "Cultural Moment",
    desc: "High-impact drops engineered for attention",
    tag: "03 / ACTIVATION",
    variant: 2,
    details:
      "Some projects aren't about slow builds — they're about engineered impact. We design cultural moments: album drops, merch releases, live activations, and social campaigns that are built to land hard and spread fast.",
    outcomes: [
      "400K+ organic impressions within 48 hours of drop",
      "Community activation generating 5K+ UGC pieces",
      "Sold-out merch run within 6 hours of release",
      "Featured across 3 major culture publications",
    ],
  },
];

export default function Haus6Website() {
  const [booted, setBooted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);

  const systemRef = useRef(null);
  const workRef = useRef(null);
  const servicesRef = useRef(null);
  const systemInView = useInView(systemRef, { once: true, margin: "-80px" });
  const workInView = useInView(workRef, { once: true, margin: "-80px" });
  const servicesInView = useInView(servicesRef, { once: true, margin: "-80px" });

  useEffect(() => {
    const sequence = async () => {
      await new Promise((r) => setTimeout(r, 300));
      setPhase(1);
      await new Promise((r) => setTimeout(r, 700));
      setPhase(2);
      await new Promise((r) => setTimeout(r, 700));
      setPhase(3);
      await new Promise((r) => setTimeout(r, 700));
      setBooted(true);
    };
    sequence();
  }, []);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      {/* BOOT OVERLAY */}
      {!booted && (
        <div className="fixed inset-0 bg-black text-white flex items-center justify-center z-50 font-mono">
          <div className="text-center space-y-4">
            <div className="text-xs tracking-[0.4em] text-neutral-500">HAUS6 SYSTEM</div>
            <div className="text-lg tracking-[0.2em]">
              {phase === 0 && "BOOTING..."}
              {phase === 1 && "INITIALIZING SIGNAL"}
              {phase === 2 && "LOADING SYSTEMS"}
              {phase === 3 && "SIGNAL LOCKED"}
            </div>
            <div className="w-40 h-px bg-neutral-800 mx-auto overflow-hidden">
              <motion.div
                className="h-full bg-white"
                initial={{ width: 0 }}
                animate={{ width: `${phase * 33}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </div>
        </div>
      )}

      <CaseModal study={activeCase} onClose={() => setActiveCase(null)} />

      {/* MAIN APP */}
      <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden selection:bg-white selection:text-black">

        {/* Cursor glow */}
        <div
          className="pointer-events-none fixed w-[500px] h-[500px] rounded-full opacity-10 blur-[120px] mix-blend-screen z-10"
          style={{
            background: "radial-gradient(circle, white, transparent 60%)",
            left: mouse.x - 250,
            top: mouse.y - 250,
          }}
        />

        {/* NAV */}
        <nav className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-8 py-6">
          <div className="text-xs tracking-[0.4em] text-neutral-500">HAUS6</div>
          <a
            href="#contact"
            className="text-xs tracking-[0.3em] text-neutral-600 hover:text-white transition border border-neutral-800 hover:border-neutral-600 px-5 py-2 rounded-full"
          >
            BOOK A CALL
          </a>
        </nav>

        {/* HERO */}
        <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay bg-[linear-gradient(to_bottom,transparent_50%,rgba(255,255,255,0.08)_51%)] bg-[length:100%_4px]" />

            <div className="relative z-10">
              <motion.h1
                className="text-[clamp(4rem,18vw,14rem)] font-bold tracking-tighter leading-none"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                HAUS6
              </motion.h1>
              <motion.div
                className="absolute top-0 left-0 w-full h-full flex items-center justify-center opacity-20 mix-blend-screen"
                animate={{ x: [0, -2, 2, 0], y: [0, 1, -1, 0] }}
                transition={{ duration: 0.4, repeat: Infinity, repeatDelay: 3 }}
              >
                <h1 className="text-[clamp(4rem,18vw,14rem)] font-bold tracking-tighter leading-none text-white">
                  HAUS6
                </h1>
              </motion.div>
            </div>
          </motion.div>

          <motion.p
            className="mt-6 text-lg max-w-md text-neutral-500"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Creative systems for artists, labels, and cultural operators.
          </motion.p>

          <motion.div
            className="absolute bottom-12 text-[10px] tracking-[0.4em] text-neutral-600"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            SCROLL
          </motion.div>
        </section>

        {/* SYSTEM */}
        <section ref={systemRef} className="py-40 px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16">
            {[
              {
                title: "01 / DISCOVER",
                desc: "Identify sound, identity, and cultural positioning. We map the landscape before we build anything.",
              },
              {
                title: "02 / BUILD",
                desc: "Develop visual worlds, rollout systems, and narratives. Every asset, every touchpoint, in sequence.",
              },
              {
                title: "03 / SCALE",
                desc: "Deploy content engines across platforms and audiences. Systems that grow without breaking.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="group"
                initial={{ opacity: 0, y: 30 }}
                animate={systemInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15 }}
              >
                <div className="text-xs tracking-[0.3em] text-neutral-600 mb-4">
                  {item.title}
                </div>
                <p className="text-xl text-neutral-300 group-hover:text-white transition leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section ref={workRef} className="py-40 px-8 border-t border-neutral-900">
          <div className="max-w-7xl mx-auto space-y-32">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={workInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.4em] text-neutral-600"
            >
              SELECTED WORK
            </motion.div>

            {CASES.map((proj, i) => (
              <motion.div
                key={i}
                className="grid md:grid-cols-2 gap-10 items-center"
                initial={{ opacity: 0, y: 40 }}
                animate={workInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.15 }}
              >
                <div
                  className="h-[400px] rounded-2xl overflow-hidden border border-neutral-900 cursor-pointer hover:border-neutral-700 transition"
                  onClick={() => setActiveCase(proj)}
                >
                  <ArtBlock variant={proj.variant} />
                </div>
                <div>
                  <div className="text-xs tracking-[0.3em] text-neutral-600 mb-4">
                    {proj.tag}
                  </div>
                  <h3 className="text-3xl mb-4 font-light">{proj.title}</h3>
                  <p className="text-neutral-500 mb-8 text-lg leading-relaxed">
                    {proj.desc}
                  </p>
                  <button
                    onClick={() => setActiveCase(proj)}
                    className="text-xs tracking-[0.3em] text-neutral-600 hover:text-white transition border border-neutral-800 hover:border-neutral-600 px-6 py-3 rounded-full cursor-pointer"
                  >
                    VIEW CASE
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* SERVICES */}
        <section ref={servicesRef} className="py-40 px-8 border-t border-neutral-900 bg-neutral-950">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={servicesInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="text-xs tracking-[0.4em] text-neutral-600 mb-16"
            >
              WHAT WE DO
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "Brand Identity",
                  desc: "Visual systems, wordmarks, color language, and style guides built for longevity.",
                },
                {
                  title: "Release Strategy",
                  desc: "Campaign architecture from announcement to DSP delivery and post-drop amplification.",
                },
                {
                  title: "Content Production",
                  desc: "Photo, video, graphic, and motion assets produced at scale across every format.",
                },
                {
                  title: "Platform Strategy",
                  desc: "Channel-specific content plans for Instagram, TikTok, YouTube, and beyond.",
                },
              ].map((s, i) => (
                <motion.div
                  key={i}
                  className="border border-neutral-900 rounded-xl p-8 hover:border-neutral-700 transition group"
                  initial={{ opacity: 0, y: 20 }}
                  animate={servicesInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <h4 className="text-lg mb-3 group-hover:text-white transition">{s.title}</h4>
                  <p className="text-neutral-600 text-sm leading-relaxed group-hover:text-neutral-400 transition">
                    {s.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <ContactSection />

        {/* FOOTER */}
        <footer className="py-16 text-center text-neutral-700 border-t border-neutral-900 text-xs tracking-[0.3em]">
          HAUS6 / MUSIC + CULTURE SYSTEMS / {new Date().getFullYear()}
        </footer>
      </div>
    </>
  );
}
