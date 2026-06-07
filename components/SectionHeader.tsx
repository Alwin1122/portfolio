import React from "react";

export function SectionHeader({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="mb-12">
      <span className="font-mono text-xs text-muted uppercase tracking-widest mb-3 block">
        {label}
      </span>
      <h2 className="font-serif text-4xl md:text-5xl text-charcoal">{title}</h2>
    </div>
  );
}
