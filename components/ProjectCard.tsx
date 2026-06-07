"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type Project = {
  title: string;
  description: string;
  tags: string[];
  year: string;
  href?: string;
  featured?: boolean;
};

export function ProjectCard({
  project,
  index = 0,
}: {
  project: Project;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
    >
      <Link
        href={project.href || "#"}
        className="group block p-6 rounded-2xl border border-border bg-cream hover:bg-cream-dark transition-all duration-300 hover:shadow-sm"
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="font-mono text-xs text-accent bg-accent-light rounded-full px-2.5 py-0.5">
                Featured
              </span>
            )}
            <span className="font-mono text-xs text-muted">{project.year}</span>
          </div>
          <motion.div
            className="text-muted group-hover:text-charcoal transition-colors"
            whileHover={{ x: 2, y: -2 }}
          >
            <ArrowUpRight className="h-5 w-5" />
          </motion.div>
        </div>

        <h3 className="font-serif text-2xl text-charcoal mb-2 group-hover:text-charcoal-soft transition-colors">
          {project.title}
        </h3>

        <p className="font-sans text-sm text-muted leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-xs text-charcoal-soft border border-border rounded-full px-3 py-1"
            >
              {tag}
            </span>
          ))}
        </div>
      </Link>
    </motion.div>
  );
}
