import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const ArtBlock = ({ variant = 0 }) => {
  const variants = [
    <svg viewBox="0 0 600 400" className="w-full h-full" key="v1">
      <rect width="100%" height="100%" fill="#0a0a0a" />
      {Array.from({ length: 60 }).map((_, i) => (
        <rect
          key={i}
          x={i * 10}
          y={180 + Math.sin(i * 0.5) * 40}
          width="4"
          height={Math.abs(Math.sin(i * 0.5)) * 120}
          fill="#ffffff"
          opacity="0.15"
        />
      ))}
    </svg>,

    <svg viewBox="0 0 600 400" className="w-full h-full" key="v2">
      <rect width="100%" height="100%" fill="#0a0a0a" />
      {Array.from({ length: 20 }).map((_, i) => (
        <line
          key={i}
          x1="0"
          y1={i * 20}
          x2="600"
          y2={i * 20 + (i % 2 === 0 ? 10 : -10)}
          stroke="#ffffff"
          strokeOpacity="0.08"
        />
      ))}
    </svg>,

    <svg viewBox="0 0 600 400" className="w-full h-full" key="v3">
      <rect width="100%" height="100%" fill="#0a0a0a" />
      {[60, 100, 140].map((r, i) => (
        <circle
          key={i}
          cx="300"
          cy="200"
          r={r}
          stroke="#ffffff"
          strokeOpacity="0.1"
          fill="none"
        />
      ))}
      <circle cx="300" cy="200" r="8" fill="#ffffff" opacity="0.7" />
    </svg>
  ];

  return variants[variant % variants.length];
};

export default function Haus6Website() {
  const [booted, setBooted] = useState(false);
  const [phase, setPhase] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  // Boot sequence
  useEffect(() => {
    const sequence = async () => {
      await new Promise(r => setTimeout(r, 300));
      setPhase(1);
      await new Promise(r => setTimeout(r, 700));
      setPhase(2);
      await new Promise(r => setTimeout(r, 700));
      setPhase(3);
      await new Promise(r => setTimeout(r, 700));
      setBooted(true);
    };
    sequence();
  }, []);

  // Mouse tracking
  useEffect(() => {
    const handleMove = (e) => {
      setMouse({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <>
      {/* BOOT OVERLAY */}
      {!booted && (
        <div className="fixed inset-0 bg-black text-white flex items-center justify-center z-50 font-mono">
          <div className="text-center space-y-4">
            <div className="text-xs tracking-[0.4em] text-neutral-500">
              HAUS6 SYSTEM
            </div>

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

      {/* MAIN APP */}
      <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden selection:bg-white selection:text-black">

        {/* Cursor Glow */}
        <div
          className="pointer-events-none fixed w-[500px] h-[500px] rounded-full opacity-10 blur-[120px] mix-blend-screen"
          style={{
            background: "radial-gradient(circle, white, transparent 60%)",
            left: mouse.x - 250,
            top: mouse.y - 250,
          }}
        />

        {/* HERO */}
        <section className="h-screen flex flex-col justify-center items-center text-center px-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
            className="relative"
          >
            <div className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay bg-[linear-gradient(to_bottom,transparent_50%,rgba(255,255,255,0.08)_51%)] bg-[length:100%_4px]" />

            <motion.img
              src="/HAUS6.png"
              alt="HAUS6"
              className="w-[60vw] max-w-[900px] object-contain relative z-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            />

            <motion.img
              src="/HAUS6.png"
              alt=""
              className="w-[60vw] max-w-[900px] object-contain absolute top-0 left-0 opacity-20 mix-blend-screen"
              animate={{ x: [0, -2, 2, 0], y: [0, 1, -1, 0] }}
              transition={{ duration: 0.4, repeat: Infinity, repeatDelay: 3 }}
            />
          </motion.div>

          <p className="mt-6 text-lg max-w-md text-neutral-500">
            Creative systems for artists, labels, and cultural operators.
          </p>

          <div className="absolute bottom-12 text-[10px] tracking-[0.4em] text-neutral-600">
            ENTER
          </div>
        </section>

        {/* SYSTEM */}
        <section className="py-40 px-8 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-16">
            {[
              {
                title: "01 / DISCOVER",
                desc: "Identify sound, identity, and cultural positioning"
              },
              {
                title: "02 / BUILD",
                desc: "Develop visual worlds, rollout systems, and narratives"
              },
              {
                title: "03 / SCALE",
                desc: "Deploy content engines across platforms and audiences"
              }
            ].map((item, i) => (
              <div key={i} className="group">
                <div className="text-xs tracking-[0.3em] text-neutral-600 mb-4">
                  {item.title}
                </div>
                <p className="text-xl text-neutral-300 group-hover:text-white transition">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* WORK */}
        <section className="py-40 px-8 border-t border-neutral-900">
          <div className="max-w-7xl mx-auto space-y-32">
            {[
              {
                title: "Artist Rollout",
                desc: "End-to-end campaign architecture for emerging talent"
              },
              {
                title: "Label System",
                desc: "Scalable content + release infrastructure"
              },
              {
                title: "Cultural Moment",
                desc: "High-impact drops engineered for attention"
              }
            ].map((proj, i) => (
              <div key={i} className="grid md:grid-cols-2 gap-10 items-center">
                <div className="h-[400px] rounded-2xl overflow-hidden border border-neutral-900">
                  <ArtBlock variant={i} />
                </div>
                <div>
                  <h3 className="text-3xl mb-4">{proj.title}</h3>
                  <p className="text-neutral-500 mb-6">{proj.desc}</p>
                  <div className="text-xs tracking-[0.3em] text-neutral-600">
                    VIEW CASE
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-16 text-center text-neutral-600 border-t border-neutral-900 text-xs tracking-[0.3em]">
          HAUS6 / MUSIC + CULTURE SYSTEMS
        </footer>

      </div>
    </>
  );
}
