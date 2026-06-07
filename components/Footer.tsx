import React from "react";
import Link from "next/link";

const nav = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl text-charcoal">
                Alwin Antony A
              </span>
              <span className="font-mono text-xs text-muted border border-border rounded-full px-2 py-0.5">
                portfolio
              </span>
            </div>
            <p className="font-sans text-xs text-muted">
              AI • Computer Vision • Full-Stack Development
            </p>
          </div>

          <nav className="flex flex-wrap gap-6">
            {nav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-sm text-muted hover:text-charcoal transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 pt-8 border-t border-border flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} Alwin Antony A. All rights reserved.
          </p>
          <a
            href="mailto:alwinantony1122@gmail.com"
            className="font-mono text-xs text-muted hover:text-charcoal transition-colors"
          >
            alwinantony1122@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
