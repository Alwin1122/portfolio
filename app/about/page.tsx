import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About Alwin Antony A.",
};

const timeline = [
  {
    label: "Education",
    title: "PSG College of Technology, Coimbatore",
    value: "B.Tech in Information Technology • 2023 - 2027",
  },
  {
    label: "Focus",
    title: "Artificial Intelligence and Computer Vision",
    value: "Deep learning, GAN architectures, intelligent systems, and real-time AI applications.",
  },
  {
    label: "Leadership",
    title: "Head, Media Team",
    value: "PSG Tech Entrepreneurs Club",
  },
];

const certifications = [
  "30 Days AI Bootcamp - Novitech Learning",
  "The Complete Web Development Bootcamp - Dr. Angela Yu, Udemy",
  "100 Days of Code: The Complete Python Pro Bootcamp - Dr. Angela Yu, Udemy",
];

const coursework = [
  "Data Structures",
  "Object-Oriented Programming using Java",
  "Operating Systems",
  "Computer Networks",
  "Artificial Intelligence",
  "Machine Learning",
];

export default function AboutPage() {
  return (
    <div className="pt-24">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="max-w-3xl">
          <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block">
            About me
          </span>

          <h1 className="font-serif text-6xl md:text-7xl text-charcoal leading-tight mb-6">
            AI-focused
            <br />
            <span className="italic text-muted">IT student.</span>
          </h1>

          <p className="font-sans text-lg text-muted leading-relaxed">
            I’m Alwin Antony A, an Information Technology undergraduate from
            PSG College of Technology, Coimbatore. I specialize in Artificial
            Intelligence, computer vision, deep learning, GAN architectures,
            intelligent systems, and full-stack development.
          </p>
        </div>
      </div>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-4">
          {timeline.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-border bg-cream p-6"
            >
              <span className="font-mono text-xs text-muted uppercase tracking-widest block mb-4">
                {item.label}
              </span>
              <h2 className="font-serif text-2xl text-charcoal mb-2">
                {item.title}
              </h2>
              <p className="font-sans text-sm text-muted leading-relaxed">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl border border-border bg-cream-dark p-8">
            <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block">
              Certifications
            </span>
            <h2 className="font-serif text-4xl text-charcoal mb-6">
              Learning path
            </h2>
            <ul className="space-y-3">
              {certifications.map((certification) => (
                <li
                  key={certification}
                  className="flex gap-3 font-sans text-sm text-muted leading-relaxed"
                >
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                  {certification}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-cream p-8">
            <span className="font-mono text-xs text-muted uppercase tracking-widest mb-4 block">
              Coursework
            </span>
            <h2 className="font-serif text-4xl text-charcoal mb-6">
              Core foundation
            </h2>
            <div className="flex flex-wrap gap-2">
              {coursework.map((course) => (
                <span
                  key={course}
                  className="font-mono text-xs text-charcoal-soft border border-border rounded-full px-3 py-1.5"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
