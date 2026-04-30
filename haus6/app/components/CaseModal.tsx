"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import ArtBlock from "./ArtBlock";

export type CaseStudy = {
  title: string;
  desc: string;
  tag: string;
  details: string;
  outcomes: string[];
  variant: number;
};

export default function CaseModal({
  study,
  onClose,
}: {
  study: CaseStudy | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!study) return;
    const handler = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="bg-neutral-950 border border-neutral-800 rounded-2xl max-w-3xl w-full max-h-[85vh] overflow-y-auto"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-64 overflow-hidden rounded-t-2xl">
              <ArtBlock variant={study.variant} />
            </div>

            <div className="p-10 space-y-6">
              <div className="text-xs tracking-[0.3em] text-neutral-600">
                {study.tag}
              </div>
              <h2 className="text-4xl font-light">{study.title}</h2>
              <p className="text-neutral-400 text-lg leading-relaxed">
                {study.details}
              </p>

              <div className="border-t border-neutral-900 pt-6 space-y-3">
                <div className="text-xs tracking-[0.3em] text-neutral-600 mb-4">
                  OUTCOMES
                </div>
                {study.outcomes.map((o, i) => (
                  <div key={i} className="flex items-start gap-3 text-neutral-300">
                    <span className="text-neutral-700 mt-1">—</span>
                    <span>{o}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={onClose}
                className="mt-4 text-xs tracking-[0.3em] text-neutral-600 hover:text-white transition border border-neutral-800 hover:border-neutral-600 px-6 py-3 rounded-full"
              >
                CLOSE
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
