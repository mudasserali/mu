"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ name: "", email: "", project: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className="py-40 px-8 border-t border-neutral-900"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="space-y-16"
        >
          <div className="space-y-4">
            <div className="text-xs tracking-[0.4em] text-neutral-600">
              CONTACT / BOOKING
            </div>
            <h2 className="text-5xl font-light">
              Let&apos;s build something.
            </h2>
            <p className="text-neutral-500 max-w-md">
              Whether you&apos;re an artist, label, or brand — tell us what
              you&apos;re working on and we&apos;ll respond within 48 hours.
            </p>
          </div>

          {sent ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-neutral-300 text-lg tracking-wide"
            >
              Signal received. We&apos;ll be in touch soon.
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {[
                { label: "YOUR NAME", key: "name", type: "text" },
                { label: "EMAIL", key: "email", type: "email" },
              ].map(({ label, key, type }) => (
                <div key={key} className="space-y-2">
                  <label className="text-xs tracking-[0.3em] text-neutral-600">
                    {label}
                  </label>
                  <input
                    type={type}
                    required
                    value={form[key as keyof typeof form]}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, [key]: e.target.value }))
                    }
                    className="w-full bg-transparent border-b border-neutral-800 focus:border-neutral-400 outline-none py-3 text-white placeholder-neutral-700 transition"
                    placeholder={`Enter your ${label.toLowerCase()}`}
                  />
                </div>
              ))}

              <div className="space-y-2">
                <label className="text-xs tracking-[0.3em] text-neutral-600">
                  TELL US ABOUT YOUR PROJECT
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.project}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, project: e.target.value }))
                  }
                  className="w-full bg-transparent border-b border-neutral-800 focus:border-neutral-400 outline-none py-3 text-white placeholder-neutral-700 transition resize-none"
                  placeholder="Artist rollout, label system, creative campaign..."
                />
              </div>

              <button
                type="submit"
                className="text-xs tracking-[0.3em] border border-neutral-700 hover:border-white text-neutral-400 hover:text-white px-8 py-4 transition rounded-full"
              >
                SEND SIGNAL
              </button>
            </form>
          )}

          <div className="pt-8 border-t border-neutral-900 flex flex-wrap gap-10 text-xs tracking-[0.3em] text-neutral-600">
            <a href="mailto:hello@haus6.com" className="hover:text-white transition">
              HELLO@HAUS6.COM
            </a>
            <a href="#" className="hover:text-white transition">
              INSTAGRAM
            </a>
            <a href="#" className="hover:text-white transition">
              TWITTER / X
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
