"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ArtBlock({ variant = 0 }: { variant?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const blocks = [
    // Bars
    <svg ref={ref} viewBox="0 0 600 400" className="w-full h-full" key="v1">
      <rect width="100%" height="100%" fill="#0a0a0a" />
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.rect
          key={i}
          x={i * 10}
          y={180 + Math.sin(i * 0.5) * 40}
          width="4"
          height={Math.abs(Math.sin(i * 0.5)) * 120}
          fill="#ffffff"
          initial={{ opacity: 0, scaleY: 0 }}
          animate={inView ? { opacity: 0.15, scaleY: 1 } : {}}
          transition={{ duration: 0.6, delay: i * 0.01 }}
          style={{ transformOrigin: "center" }}
          whileHover={{ opacity: 0.5, scaleY: 1.2 }}
        />
      ))}
    </svg>,

    // Lines
    <svg viewBox="0 0 600 400" className="w-full h-full" key="v2">
      <rect width="100%" height="100%" fill="#0a0a0a" />
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.line
          key={i}
          x1="0"
          y1={i * 20}
          x2="600"
          y2={i * 20 + (i % 2 === 0 ? 10 : -10)}
          stroke="#ffffff"
          strokeOpacity="0"
          animate={inView ? { strokeOpacity: 0.08 } : {}}
          transition={{ duration: 0.8, delay: i * 0.04 }}
        />
      ))}
    </svg>,

    // Rings
    <svg viewBox="0 0 600 400" className="w-full h-full" key="v3">
      <rect width="100%" height="100%" fill="#0a0a0a" />
      {[60, 100, 140].map((r, i) => (
        <motion.circle
          key={i}
          cx="300"
          cy="200"
          r={r}
          stroke="#ffffff"
          fill="none"
          strokeOpacity="0"
          animate={inView ? { strokeOpacity: 0.1, r: [r - 10, r] } : {}}
          transition={{ duration: 0.8, delay: i * 0.2 }}
        />
      ))}
      <motion.circle
        cx="300"
        cy="200"
        r="8"
        fill="#ffffff"
        initial={{ opacity: 0, scale: 0 }}
        animate={inView ? { opacity: 0.7, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.8 }}
      />
    </svg>,
  ];

  return (
    <div
      ref={variant !== 0 ? undefined : ref}
      className="w-full h-full group cursor-pointer"
    >
      {blocks[variant % blocks.length]}
    </div>
  );
}
