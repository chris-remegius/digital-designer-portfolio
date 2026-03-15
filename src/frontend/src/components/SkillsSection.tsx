import { Brain, Layers, Palette, Type, Wand2, Zap } from "lucide-react";

const skills = [
  {
    icon: Layers,
    title: "Introduction to Web Design",
    description:
      "Foundations of visual hierarchy, grid systems, and user-centered layout that converts visitors into believers.",
    color: "oklch(0.72 0.19 200)",
    gradient:
      "linear-gradient(135deg, oklch(0.72 0.19 200), oklch(0.55 0.22 290))",
  },
  {
    icon: Wand2,
    title: "Advanced Styling",
    description:
      "Pushing CSS to its limits — glassmorphism, neumorphism, OKLCH color science, and token-driven design systems.",
    color: "oklch(0.62 0.24 290)",
    gradient:
      "linear-gradient(135deg, oklch(0.62 0.24 290), oklch(0.52 0.22 310))",
  },
  {
    icon: Zap,
    title: "Motion & Interaction",
    description:
      "Micro-animations and physics-based transitions that guide attention and make interfaces feel alive.",
    color: "oklch(0.70 0.20 185)",
    gradient:
      "linear-gradient(135deg, oklch(0.70 0.20 185), oklch(0.65 0.22 200))",
  },
  {
    icon: Palette,
    title: "Brand Systems",
    description:
      "Cohesive visual identities — from color and typography to iconography and tone — that scale across touchpoints.",
    color: "oklch(0.68 0.22 310)",
    gradient:
      "linear-gradient(135deg, oklch(0.68 0.22 310), oklch(0.62 0.24 290))",
  },
  {
    icon: Type,
    title: "Typography",
    description:
      "Type as interface: variable fonts, optical sizing, editorial pacing, and expressive text layouts.",
    color: "oklch(0.72 0.19 200)",
    gradient:
      "linear-gradient(135deg, oklch(0.72 0.19 200), oklch(0.68 0.18 210))",
  },
  {
    icon: Brain,
    title: "Design Thinking",
    description:
      "Human-centered problem solving — research, ideation, rapid prototyping, and iterative refinement.",
    color: "oklch(0.62 0.24 290)",
    gradient:
      "linear-gradient(135deg, oklch(0.55 0.22 270), oklch(0.62 0.24 290))",
  },
];

const PAD = ["01", "02", "03", "04", "05", "06"];

export default function SkillsSection() {
  return (
    <section
      id="skills"
      data-ocid="skills.section"
      className="relative py-32 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <p className="text-xs font-medium tracking-[0.22em] uppercase text-primary mb-4">
            How I Work
          </p>
          <h2 className="font-display font-bold text-[clamp(2.5rem,5vw,4rem)] leading-tight tracking-tight text-foreground">
            The <span className="gradient-text-cyan-purple">Process</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
            Six disciplines. One cohesive methodology. Built to deliver work
            that holds up.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.title}
                className="glass-card rounded-2xl p-7 group relative overflow-hidden cursor-default"
              >
                {/*
                  FIX 3 — Oversized counter number as background motif:
                  Gives each card a unique visual identity and editorial feel.
                  Sits behind all content at near-zero opacity, reveals on hover.
                */}
                <div
                  className="absolute -right-3 -top-4 font-display font-extrabold select-none pointer-events-none leading-none transition-opacity duration-400"
                  style={{
                    fontSize: "clamp(5rem, 9vw, 7.5rem)",
                    color: skill.color,
                    opacity: 0.045,
                  }}
                  aria-hidden="true"
                >
                  {PAD[i]}
                </div>

                {/* Radial glow reveal on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
                  style={{
                    background: `radial-gradient(ellipse at 20% 20%, ${skill.color}22 0%, transparent 65%)`,
                  }}
                  aria-hidden="true"
                />

                {/*
                  FIX 3 — Left accent bar:
                  A gradient stripe that slides in from center on hover,
                  giving each card a distinct color fingerprint.
                */}
                <div
                  className="skill-card-accent"
                  style={{ background: skill.gradient }}
                  aria-hidden="true"
                />

                {/* Icon badge — larger and more impactful */}
                <div
                  className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `${skill.color}18`,
                    border: `1px solid ${skill.color}35`,
                    boxShadow: `0 0 20px ${skill.color}18, inset 0 1px 0 ${skill.color}25`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: skill.color }} />
                </div>

                <h3 className="relative font-display font-semibold text-base text-foreground mb-2.5 leading-snug">
                  {skill.title}
                </h3>
                <p className="relative text-sm text-muted-foreground leading-relaxed">
                  {skill.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
