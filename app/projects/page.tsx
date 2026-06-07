import type { Metadata } from "next";
import { ProjectCard, type Project } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Projects",
  description: "AI, computer vision, and full-stack projects by Alwin Antony A.",
};

const projects: Project[] = [
  {
    title: "LQP-GAN: Content-Aware JPEG Compression",
    description:
      "Designed a GAN-based framework to predict adaptive quantization parameters for content-aware JPEG compression. Implemented a differentiable JPEG pipeline for end-to-end optimization, achieved +6.73 dB PSNR over standard JPEG on DIV2K, and reduced compression artifacts while maintaining equivalent file sizes.",
    tags: ["GANs", "Deep Learning", "Computer Vision", "PyTorch", "Image Compression"],
    year: "Ongoing",
    featured: true,
  },
  {
    title: "Real-Time Sign Language Translation System",
    description:
      "Developed a real-time gesture-to-text system using pose/keypoint extraction and temporal sequence modeling for dynamic gesture recognition.",
    tags: ["Computer Vision", "Deep Learning", "Real-Time AI", "Pose Estimation"],
    year: "2024",
  },
  {
    title: "Restaurant Management System",
    description:
      "Built a full-stack MERN application for order and menu management with responsive UI and real-time updates.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Full Stack"],
    year: "2024",
  },
];

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="max-w-2xl">
          <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block">
            Projects
          </span>
          <h1 className="font-serif text-6xl md:text-7xl text-charcoal leading-tight mb-6">
            Research and
            <br />
            <span className="italic text-muted">real builds.</span>
          </h1>
          <p className="font-sans text-lg text-muted leading-relaxed">
            A focused collection of AI, computer vision, GAN-based research,
            and full-stack development projects.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
