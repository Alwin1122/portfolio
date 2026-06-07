import type { Metadata } from "next";
import { ServiceCard, type Service } from "@/components/ServiceCard";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technical skills of Alwin Antony A.",
};

const skillGroups: Service[] = [
  {
    icon: "code",
    title: "Languages",
    description:
      "Programming languages used across coursework, projects, and system building.",
    details: ["Python", "Java", "C", "JavaScript"],
  },
  {
    icon: "brain",
    title: "AI / ML",
    description:
      "Core area of interest focused on intelligent systems and visual understanding.",
    details: ["Deep Learning", "GANs", "Computer Vision", "PyTorch", "TensorFlow"],
  },
  {
    icon: "database",
    title: "Web / Database",
    description:
      "Full-stack development tools for building data-driven web applications.",
    details: ["MERN Stack", "MongoDB", "Express.js", "React.js", "Node.js", "Supabase"],
  },
  {
    icon: "git",
    title: "Tools",
    description:
      "Development, database, networking, and system tools used in practical work.",
    details: ["Git", "Linux", "MongoDB Atlas", "Wireshark", "Cisco Packet Tracer"],
  },
  {
    icon: "layers",
    title: "Coursework",
    description:
      "Academic foundations supporting software engineering and AI development.",
    details: [
      "Data Structures",
      "OOP using Java",
      "Operating Systems",
      "Computer Networks",
      "Artificial Intelligence",
      "Machine Learning",
    ],
  },
  {
    icon: "zap",
    title: "Interests",
    description:
      "Areas where I want to keep building deeper practical and research-level projects.",
    details: ["Real-Time AI", "Image Compression", "Gesture Recognition", "Applied Computer Vision"],
  },
];

export default function SkillsPage() {
  return (
    <div className="pt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="max-w-2xl">
          <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block">
            Skills
          </span>
          <h1 className="font-serif text-6xl md:text-7xl text-charcoal leading-tight mb-6">
            Technical
            <br />
            <span className="italic text-muted">toolkit.</span>
          </h1>
          <p className="font-sans text-lg text-muted leading-relaxed">
            My current stack covers AI/ML, computer vision, full-stack web
            development, networking tools, and core computer science coursework.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, index) => (
            <ServiceCard key={group.title} service={group} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
