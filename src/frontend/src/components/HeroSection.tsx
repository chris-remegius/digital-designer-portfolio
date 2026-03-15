import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const btnWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = btnWrapRef.current;
    const btn = btnRef.current;
    if (!wrap || !btn) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = wrap.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const maxDist = 200;
      if (dist < maxDist) {
        const strength = (1 - dist / maxDist) * 0.4;
        btn.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
      } else {
        btn.style.transform = "translate(0,0)";
      }
    };
    const handleMouseLeave = () => {
      if (btn) btn.style.transform = "translate(0,0)";
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      data-ocid="hero.section"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-10 text-center overflow-hidden"
    >
      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.95 0.005 265 / 0.035) 1px, transparent 1px), linear-gradient(90deg, oklch(0.95 0.005 265 / 0.035) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        aria-hidden="true"
      />

      {/* Eyebrow badge */}
      <div className="animate-fade-in [animation-delay:0.1s] mb-8">
        <span className="inline-flex items-center gap-2.5 text-xs font-medium tracking-[0.22em] uppercase px-5 py-2.5 rounded-full glass-card text-primary">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Available for Projects &middot; 2026
        </span>
      </div>

      {/*
        FIX 1 — Hero typography:
        "Crafting Digital" and "That Move People" stay in display grotesque.
        "Experiences" uses Instrument Serif italic — the serif/sans contrast
        creates the editorial tension Awwwards-level sites are known for.
        Scale bumped to clamp(3.5rem, 10vw, 9.5rem).
      */}
      <h1 className="animate-fade-up [animation-delay:0.2s] font-display font-extrabold leading-[0.92] tracking-[-0.035em] max-w-[18ch]">
        <span className="block text-[clamp(3.5rem,10vw,9.5rem)] text-foreground">
          Crafting Digital
        </span>
        {/* Accent line: grotesque weight contrasts with italic serif */}
        <span
          className="block text-[clamp(3.5rem,10vw,9.5rem)]"
          style={{ lineHeight: "1.0" }}
        >
          <span className="hero-accent-word">Experiences</span>
        </span>
        <span className="block text-[clamp(3.5rem,10vw,9.5rem)] text-foreground">
          That Move People
        </span>
      </h1>

      {/* Thin horizontal rule separating headline from sub-copy */}
      <div
        className="animate-fade-in [animation-delay:0.55s] mt-10 w-24 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.19 200 / 0.6), transparent)",
        }}
        aria-hidden="true"
      />

      {/* Sub-headline — larger, more confident */}
      <p className="animate-fade-up [animation-delay:0.45s] mt-6 text-xl md:text-2xl text-muted-foreground font-light tracking-[0.06em] max-w-lg">
        Digital
        Designer&nbsp;&nbsp;·&nbsp;&nbsp;UI/UX&nbsp;&nbsp;·&nbsp;&nbsp;Brand
        Strategist
      </p>

      {/* Magnetic CTA */}
      <div
        ref={btnWrapRef}
        className="animate-fade-up [animation-delay:0.62s] mt-12"
      >
        <a
          ref={btnRef}
          href="#projects"
          data-ocid="hero.primary_button"
          className="cta-glow inline-flex items-center gap-3 px-10 py-4 rounded-full font-semibold text-base tracking-wide cursor-pointer select-none"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.72 0.19 200), oklch(0.52 0.24 290))",
            color: "oklch(0.97 0.003 265)",
            transition:
              "transform 0.12s cubic-bezier(0.23,1,0.32,1), box-shadow 0.3s",
          }}
        >
          View My Work
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="animate-fade-in [animation-delay:1.3s] absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground opacity-60">
          Scroll
        </span>
        <ChevronDown className="scroll-bounce w-4 h-4 text-muted-foreground opacity-60" />
      </div>
    </section>
  );
}
