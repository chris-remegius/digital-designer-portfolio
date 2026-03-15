import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";

const projects = [
  {
    id: 1,
    title: "The Startup",
    category: "Brand Identity · Web Design",
    description:
      "Full-stack brand and digital presence for a Series A fintech startup — from zero to funded in six months.",
    image: "/assets/generated/project-startup.dim_800x500.jpg",
    hoverGradient:
      "linear-gradient(160deg, oklch(0.40 0.26 290 / 0.75), oklch(0.60 0.22 200 / 0.65))",
    tag: "Fintech",
    index: "01",
  },
  {
    id: 2,
    title: "The Portfolio",
    category: "UI/UX · Design System",
    description:
      "A modular, token-driven portfolio platform for a creative studio — shipped with a full Figma component library.",
    image: "/assets/generated/project-portfolio.dim_800x500.jpg",
    hoverGradient:
      "linear-gradient(160deg, oklch(0.55 0.22 200 / 0.75), oklch(0.62 0.20 165 / 0.65))",
    tag: "Creative",
    index: "02",
  },
  {
    id: 3,
    title: "The Campaign",
    category: "Motion · Campaign Design",
    description:
      "High-impact digital campaign for a global fashion label — 14M impressions, 3× click-through benchmark.",
    image: "/assets/generated/project-campaign.dim_800x500.jpg",
    hoverGradient:
      "linear-gradient(160deg, oklch(0.65 0.22 40 / 0.75), oklch(0.60 0.26 340 / 0.65))",
    tag: "Fashion",
    index: "03",
  },
];

function ProjectCard({
  project,
  ocid,
}: { project: (typeof projects)[0]; ocid: string }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -10;
    const rotY = ((x - cx) / cx) * 10;
    card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.015,1.015,1.015)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform =
        "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)";
    }
  };

  return (
    <div
      ref={cardRef}
      data-ocid={ocid}
      className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
      style={{ transition: "transform 0.18s cubic-bezier(0.23,1,0.32,1)" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image region */}
      <div className="relative overflow-hidden h-56">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
          style={{ transition: "transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)" }}
        />

        {/* Hover gradient overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: project.hoverGradient }}
          aria-hidden="true"
        />

        {/* Persistent dark gradient at bottom for text legibility */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16"
          style={{
            background:
              "linear-gradient(to top, oklch(0.09 0.015 265 / 0.7), transparent)",
          }}
          aria-hidden="true"
        />

        {/* Category tag — top left */}
        <span className="absolute top-4 left-4 text-[11px] font-semibold tracking-[0.12em] uppercase px-3 py-1.5 rounded-full bg-black/50 text-white backdrop-blur-md border border-white/15">
          {project.tag}
        </span>

        {/*
          FIX 2 — Large project index number in image corner:
          Gives each card a magazine-quality editorial feel.
        */}
        <span
          className="absolute bottom-3 right-4 font-display font-extrabold leading-none select-none"
          style={{
            fontSize: "2.25rem",
            color: "oklch(0.95 0.005 265 / 0.18)",
            letterSpacing: "-0.04em",
          }}
          aria-hidden="true"
        >
          {project.index}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-[11px] tracking-[0.18em] uppercase text-muted-foreground mb-2 font-medium">
          {project.category}
        </p>
        <h3 className="font-display font-bold text-xl text-foreground mb-3 tracking-tight">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-5">
          {project.description}
        </p>

        {/*
          FIX 2 — Pill CTA replaces passive inline text:
          Transparent at rest → gradient fill on hover. Arrow slides on hover.
        */}
        <a href="#contact" className="view-case-pill">
          <span>View Case</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      data-ocid="projects.section"
      className="relative py-32 px-6 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-primary mb-4">
              Case Studies
            </p>
            <h2 className="font-display font-bold text-[clamp(2.5rem,5vw,4rem)] leading-tight tracking-tight text-foreground">
              Selected <span className="gradient-text-purple-cyan">Work</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm leading-relaxed">
            A curated set of projects spanning brand, digital, and motion — each
            pushing the brief a little further.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <ProjectCard
              key={p.id}
              project={p}
              ocid={`projects.card.${p.id}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
