"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const points = [
  "AI and computer vision systems",
  "GAN-based research and image compression",
  "Full-stack web applications",
  "Clean, practical, production-minded builds",
];

export function AboutSection() {
  return (
    <section className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-5 gap-12 items-start">
        <div className="md:col-span-2">
          <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block">
            About
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-charcoal leading-tight">
            Code,
            <br />
            <span className="italic text-muted">vision,</span>
            <br />
            and systems.
          </h2>
        </div>

        <div className="md:col-span-3 space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-sans text-lg text-muted leading-relaxed"
          >
            I’m an Information Technology undergraduate at PSG College of
            Technology, focused on Artificial Intelligence, computer vision,
            GAN architectures, and full-stack development. I like building
            research-driven systems that are measurable, useful, and clear to
            use.
          </motion.p>

          <div className="grid sm:grid-cols-2 gap-3">
            {points.map((point, index) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-2xl border border-border bg-cream p-4"
              >
                <p className="font-mono text-xs text-charcoal-soft">{point}</p>
              </motion.div>
            ))}
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-sans text-sm text-charcoal hover:text-accent transition-colors group"
          >
            More about me
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
