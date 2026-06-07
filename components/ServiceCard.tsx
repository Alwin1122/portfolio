"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Code2,
  Database,
  GitBranch,
  Globe,
  Layers,
  Palette,
  Shield,
  Zap,
} from "lucide-react";

const iconMap = {
  brain: Brain,
  code: Code2,
  database: Database,
  git: GitBranch,
  globe: Globe,
  layers: Layers,
  palette: Palette,
  shield: Shield,
  zap: Zap,
} as const;

export type ServiceIconName = keyof typeof iconMap;

export type Service = {
  icon: ServiceIconName;
  title: string;
  description: string;
  details: string[];
};

export function ServiceCard({
  service,
  index = 0,
}: {
  service: Service;
  index?: number;
}) {
  const Icon = iconMap[service.icon];

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="p-6 rounded-2xl border border-border bg-cream hover:bg-cream-dark transition-all duration-300 group"
    >
      <div className="w-10 h-10 rounded-xl bg-accent-light flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
        <Icon className="h-5 w-5 text-accent" />
      </div>

      <h3 className="font-serif text-2xl text-charcoal mb-2">
        {service.title}
      </h3>

      <p className="font-sans text-sm text-muted leading-relaxed mb-5">
        {service.description}
      </p>

      <ul className="space-y-2">
        {service.details.map((detail) => (
          <li
            key={detail}
            className="flex items-center gap-2 font-mono text-xs text-charcoal-soft"
          >
            <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
            {detail}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
