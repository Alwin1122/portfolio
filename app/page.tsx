import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/Hero";
import { AboutSection } from "@/components/AboutSection";
import { ProjectCard, type Project } from "@/components/ProjectCard";
import { ServiceCard, type Service } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";

const featuredProjects: Project[] = [
  {
    title: "LQP-GAN: Content-Aware JPEG Compression",
    description:
      "A GAN-based framework for adaptive JPEG compression with a differentiable JPEG pipeline and measurable PSNR improvement.",
    tags: ["GANs", "Computer Vision", "PyTorch", "Image Compression"],
    year: "Ongoing",
    featured: true,
    href: "/projects",
  },
  {
    title: "Real-Time Sign Language Translation System",
    description:
      "A real-time gesture-to-text system using pose/keypoint extraction and temporal sequence modeling.",
    tags: ["Computer Vision", "Deep Learning", "Pose Estimation"],
    year: "2024",
    href: "/projects",
  },
  {
    title: "Restaurant Management System",
    description:
      "A full-stack MERN application for order and menu management with responsive UI and real-time updates.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    year: "2024",
    href: "/projects",
  },
];

const skillGroups: Service[] = [
  {
    icon: "brain",
    title: "AI / ML",
    description:
      "Building intelligent systems using deep learning, GANs, and computer vision workflows.",
    details: ["Deep Learning", "GANs", "Computer Vision", "PyTorch", "TensorFlow"],
  },
  {
    icon: "code",
    title: "Full Stack",
    description:
      "Creating responsive web applications with practical database-backed workflows.",
    details: ["React", "Node.js", "Express", "MongoDB", "Supabase"],
  },
  {
    icon: "git",
    title: "Tools & Systems",
    description:
      "Working with developer tools, networking tools, and Linux-based environments.",
    details: ["Git", "Linux", "MongoDB Atlas", "Wireshark", "Cisco Packet Tracer"],
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <div className="px-6 max-w-6xl mx-auto">
        <div className="h-px bg-border w-full" />
      </div>

      <AboutSection />

      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="font-mono text-xs text-muted uppercase tracking-widest mb-3 block">
              Selected work
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-charcoal">
              Featured projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="hidden md:flex items-center gap-2 font-sans text-sm text-muted hover:text-charcoal transition-colors group"
          >
            View all
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="font-mono text-xs text-muted uppercase tracking-widest mb-3 block">
            Capabilities
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal">
            Skills I work with
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {skillGroups.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-6xl mx-auto">
        <div className="rounded-3xl border border-border bg-cream-dark p-10 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <span className="font-mono text-xs text-muted uppercase tracking-widest mb-3 block">
              Contact
            </span>

            <h2 className="font-serif text-4xl text-charcoal">
              Have an opportunity or idea?
            </h2>

            <p className="font-sans text-muted mt-3 max-w-md">
              I’m open to AI, full-stack, research, internship, and
              collaboration opportunities.
            </p>
          </div>

          <Button asChild size="lg" className="flex-shrink-0">
            <Link href="/contact">
              Start a conversation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
