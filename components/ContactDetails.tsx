"use client";

import React from "react";
import { Clock, Mail, MapPin } from "lucide-react";

const iconMap = {
  mail: Mail,
  clock: Clock,
  mapPin: MapPin,
} as const;

export type ContactIconName = keyof typeof iconMap;

type DetailItem = {
  icon: ContactIconName;
  label: string;
  value: string;
};

export function ContactDetails({ details }: { details: DetailItem[] }) {
  return (
    <div className="p-6 rounded-2xl border border-border bg-cream-dark space-y-5">
      {details.map(({ icon, label, value }) => {
        const Icon = iconMap[icon];
        return (
          <div key={label} className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-accent-light flex items-center justify-center flex-shrink-0">
              <Icon className="h-4 w-4 text-accent" />
            </div>
            <div>
              <span className="font-mono text-xs text-muted uppercase tracking-widest block mb-0.5">
                {label}
              </span>
              <p className="font-sans text-sm text-charcoal">{value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
