import type { Metadata } from "next";
import { ContactDetails } from "@/components/ContactDetails";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Alwin Antony A.",
};

const details = [
  {
    icon: "mail" as const,
    label: "Email",
    value: "alwinantony1122@gmail.com",
  },
  {
    icon: "mapPin" as const,
    label: "Based in",
    value: "Coimbatore, Tamil Nadu, India",
  },
  {
    icon: "clock" as const,
    label: "Open to",
    value: "AI, full-stack, research, internship, and collaboration opportunities",
  },
];

export default function ContactPage() {
  return (
    <div className="pt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="max-w-xl">
          <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block">
            Get in touch
          </span>
          <h1 className="font-serif text-6xl md:text-7xl text-charcoal leading-tight mb-6">
            Let’s build
            <br />
            <span className="italic text-muted">something useful.</span>
          </h1>
          <p className="font-sans text-lg text-muted leading-relaxed">
            I’m open to AI, full-stack, research, internship, and collaboration
            opportunities. Send a message and I’ll get back to you.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-3">
            <ContactForm />
          </div>

          <div className="md:col-span-2 space-y-6">
            <ContactDetails details={details} />

            <div className="p-6 rounded-2xl border border-border bg-cream">
              <h3 className="font-serif text-xl text-charcoal mb-2">
                Portfolio focus
              </h3>
              <p className="font-sans text-sm text-muted leading-relaxed">
                AI systems, computer vision applications, GAN-based research,
                and practical full-stack web solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
