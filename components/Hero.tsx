"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const highlights = [
  { label: "Focus", value: "AI + Vision" },
  { label: "Research", value: "GANs" },
  { label: "Builds", value: "Full Stack" },
];

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 max-w-6xl mx-auto">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        <motion.div variants={item} className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs text-muted tracking-widest uppercase border border-border rounded-full px-3 py-1">
            IT Undergraduate
          </span>
          <span className="font-mono text-xs text-muted">
            — Coimbatore, India
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-serif text-6xl md:text-8xl lg:text-9xl text-charcoal leading-[0.9] tracking-tight max-w-5xl"
        >
          Building intelligent
          <br />
          <span className="text-muted italic">systems with code.</span>
        </motion.h1>

        <motion.p
          variants={item}
          className="font-sans text-lg text-muted max-w-2xl leading-relaxed"
        >
          I’m Alwin Antony A, an Information Technology undergraduate focused on
          Artificial Intelligence, computer vision, GANs, and full-stack systems
          that solve real-world problems.
        </motion.p>

        <motion.div variants={item} className="flex items-center gap-4 pt-4">
          <Button asChild size="lg">
            <Link href="/projects">
              View my work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/contact">Get in touch</Link>
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-20"
      >
        {highlights.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-border bg-cream-dark/70 p-5"
          >
            <p className="font-mono text-xs text-muted uppercase tracking-widest mb-2">
              {item.label}
            </p>
            <p className="font-serif text-2xl text-charcoal">{item.value}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
