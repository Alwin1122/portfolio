"use client";

import React from "react";
import { motion } from "framer-motion";

type Member = {
  name: string;
  role: string;
  bio: string;
  initials: string;
};

export function TeamMember({
  member,
  index = 0,
}: {
  member: Member;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="p-6 rounded-2xl border border-border hover:bg-cream-dark transition-colors"
    >
      <div className="w-12 h-12 rounded-full bg-accent-light flex items-center justify-center mb-5">
        <span className="font-mono text-sm text-accent font-medium">
          {member.initials}
        </span>
      </div>

      <h3 className="font-serif text-xl text-charcoal mb-0.5">{member.name}</h3>
      <span className="font-mono text-xs text-accent mb-3 block">
        {member.role}
      </span>
      <p className="font-sans text-sm text-muted leading-relaxed">
        {member.bio}
      </p>
    </motion.div>
  );
}
