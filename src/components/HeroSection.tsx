"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Film, Play, Sparkles, TrendingUp, Users, Video, Wand2 } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import { videoProjects } from "@/data/projects";
import mediaManifest from "@/data/media-manifest.json";
import { scrollToSection } from "@/components/SmoothScrollProvider";
import { BidiText } from "@/components/BidiText";
import { withBasePath } from "@/lib/assetPath";

gsap.registerPlugin(useGSAP);

const orbitLayoutDesktop = [
  {
    pos: "top-[16%] start-[5%] lg:start-[11%] -rotate-6",
    depth: 18,
    delay: "0s",
    icon: TrendingUp,
    accent: "bg-red-500/15 text-red-500",
  },
  {
    pos: "top-[45%] start-[1%] lg:start-[6%] rotate-3",
    depth: 26,
    delay: "0.7s",
    icon: Users,
    accent: "bg-violet-500/15 text-violet-500",
  },
  {
    pos: "bottom-[10%] start-[7%] lg:start-[13%] -rotate-3",
    depth: 14,
    delay: "1.4s",
    icon: Sparkles,
    accent: "bg-amber-500/15 text-amber-500",
  },
  {
    pos: "top-[16%] end-[5%] lg:end-[11%] rotate-6",
    depth: 20,
    delay: "0.4s",
    icon: Film,
    accent: "bg-lime-500/15 text-lime-600",
  },
  {
    pos: "top-[45%] end-[1%] lg:end-[6%] -rotate-3",
    depth: 28,
    delay: "1.1s",
    icon: Video,
    accent: "bg-teal-500/15 text-teal-500",
  },
  {
    pos: "bottom-[10%] end-[7%] lg:end-[13%] rotate-3",
    depth: 15,
    delay: "1.8s",
    icon: Wand2,
    accent: "bg-slate-500/15 text-slate-500",
  },
];

export function HeroSection() {
  const { lang, theme, openVideo } = usePortfolio();
  const t = translations[lang].hero;
  const heroRef = useRef<HTMLElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const portraitSrc = withBasePath(
    mediaManifest.assets.heroPortrait || "/assets/hero-portrait.png"
  );
  const featuredShowreel =
    videoProjects.find((p) => p.featuredShowreel) ?? videoProjects[0];

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".hero-orbit-card", {
        scale: 0.92,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.2,
        ease: "power2.out",
      });
    },
    { scope: heroRef }
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover)").matches) return;
    if (!ringRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    const cards = ringRef.current.querySelectorAll<HTMLElement>("[data-depth]");
    cards.forEach((card) => {
      const depth = Number(card.dataset.depth || 16);
      gsap.to(card, {
        x: nx * depth,
        y: ny * depth * 0.65,
        duration: 0.65,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  };

  const handleMouseLeave = () => {
    if (!ringRef.current) return;
    const cards = ringRef.current.querySelectorAll<HTMLElement>("[data-depth]");
    gsap.to(cards, {
      x: 0,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const isLightHero = theme === "editorial-cinema";

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100dvh] w-full overflow-hidden pt-28 pb-0 transition-colors liquid-backdrop"
      style={{ backgroundColor: "var(--bg-hero)", color: "var(--text-light-primary)" }}
    >
      {/* Subtle 4-point sparkles & rotating circular stamp */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 relative">
        {/* Rotating Circular Stamp Badge (Upper End Corner) */}
        <div
          aria-hidden="true"
          className="hidden md:flex absolute top-2 end-6 lg:end-10 h-24 w-24 items-center justify-center pointer-events-none select-none opacity-80"
        >
          <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
            <defs>
              <path
                id="heroStampCircle"
                d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
              />
            </defs>
            <text
              className="fill-current text-[8.2px] font-bold tracking-[0.22em] uppercase"
              style={{ color: "var(--text-light-primary)" }}
            >
              <textPath href="#heroStampCircle">{t.stampText}</textPath>
            </text>
          </svg>
          <span className="absolute text-[#DC2626] text-base leading-none">✦</span>
        </div>

        {/* Giant Editorial Headline + Dual CTAs */}
        <div className="mx-auto max-w-4xl text-center relative z-20">
          <h1 className="hero-stagger font-editorial text-4xl sm:text-6xl lg:text-[4.6rem] font-semibold tracking-tight leading-[1.06]">
            <span>{t.titlePrefix}</span>{" "}
            <span className="italic font-medium text-[#DC2626] md:text-inherit">
              <em className="italic">{t.titleAccent}</em>
            </span>
          </h1>

          <p
            className="hero-stagger mx-auto mt-5 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed"
            style={{ color: "var(--text-light-muted)" }}
          >
            {t.subtitle}
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => openVideo(featuredShowreel)}
              className={`press-scale inline-flex items-center gap-2.5 rounded-full ps-6 pe-5 py-3.5 text-sm font-semibold shadow-md transition-colors duration-200 ${
                isLightHero
                  ? "bg-[#0F172A] text-white hover:bg-[#DC2626]"
                  : "bg-[#DC2626] text-white hover:bg-[#b91c1c]"
              }`}
            >
              <Play className="h-4 w-4 fill-current translate-x-[1px]" />
              <span>{t.watchShowreel}</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="press-scale inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-hero-card)] ps-6 pe-5 py-3.5 text-sm font-semibold glass-surface hover:border-[#DC2626]/50 transition-colors duration-200"
            >
              <span>{t.startProject}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Centerpiece Composition: Portrait + Curved SVG Hairlines + 6 Orbiting 3D Cards */}
        <div
          ref={ringRef}
          className="relative mx-auto mt-8 sm:mt-10 max-w-6xl min-h-[430px] sm:min-h-[500px] lg:min-h-[540px] flex items-end justify-center"
          style={{ perspective: "1200px" }}
        >
          {/* Hairline Curved SVG Connector Lines (Reference A) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1100 500"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full hidden md:block"
          >
            <path
              d="M 85 -20 C 120 140, 260 270, 415 265"
              stroke="var(--svg-hairline)"
              strokeWidth="1.2"
            />
            <path
              d="M 1015 -10 C 970 150, 820 270, 675 260"
              stroke="var(--svg-hairline)"
              strokeWidth="1.2"
            />
            <ellipse
              cx="550"
              cy="285"
              rx="340"
              ry="130"
              stroke="var(--svg-hairline)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />
          </svg>

          {/* Left Tilted Micro Note Card (Desktop Outer Flank — Reference A) */}
          <div
            data-depth="10"
            className="hidden xl:block absolute -top-32 start-0 w-52 -rotate-6 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-hero-card)] p-3.5 shadow-sm glass-surface z-10"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#DC2626]/10 text-[#DC2626] mb-1.5">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <p className="text-xs font-bold leading-snug">{t.leftNoteTitle}</p>
            <p className="mt-1 text-[11px] leading-relaxed" style={{ color: "var(--text-light-muted)" }}>
              <BidiText text={t.leftNoteDesc} />
            </p>
          </div>

          {/* Right Tilted Micro Note Card (Desktop Outer Flank — Reference A) */}
          <div
            data-depth="12"
            className="hidden xl:block absolute -top-28 end-0 w-52 rotate-6 rounded-2xl border border-[var(--border-light)] bg-[var(--bg-hero-card)] p-3.5 shadow-sm glass-surface z-10"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#0D9488]/10 text-[#0D9488] mb-1.5">
              <Wand2 className="h-3.5 w-3.5" />
            </span>
            <p className="text-xs font-bold leading-snug">{t.rightNoteTitle}</p>
            <p className="mt-1 text-[11px] leading-relaxed" style={{ color: "var(--text-light-muted)" }}>
              <BidiText text={t.rightNoteDesc} />
            </p>
          </div>

          {/* Portrait Cutout */}
          <div className="relative z-10 flex items-end justify-center w-[280px] sm:w-[370px] lg:w-[430px] select-none">
            <div
              aria-hidden="true"
              className="absolute bottom-6 h-72 w-72 sm:h-96 sm:w-96 rounded-full blur-3xl opacity-35"
              style={{
                background:
                  theme === "editorial-cinema"
                    ? "radial-gradient(circle, rgba(220,38,38,0.16) 0%, transparent 70%)"
                    : "radial-gradient(circle, rgba(220,38,38,0.34) 0%, rgba(13,148,136,0.18) 55%, transparent 75%)",
              }}
            />
            <img
              src={portraitSrc}
              alt="Abdulwahab Mahmoud — Video Editor & AI Video Advertising Specialist"
              className="relative z-10 w-full h-auto object-contain max-h-[430px] sm:max-h-[490px] drop-shadow-[0_24px_45px_rgba(0,0,0,0.22)]"
            />
          </div>

          {/* 6 Orbiting 3D-Tilted Frosted Glassmorphic Cards (Desktop / Tablet Overlay Ring) */}
          <div className="hidden md:block pointer-events-none absolute inset-0 z-20">
            {t.orbitCards.map((card, i) => {
              const layout = orbitLayoutDesktop[i];
              const IconComp = layout.icon;
              return (
                <div
                  key={card.title}
                  data-depth={layout.depth}
                  className={`hero-orbit-card pointer-events-auto absolute ${layout.pos} w-[205px] lg:w-[232px]`}
                >
                  <div
                    style={{ animationDelay: layout.delay }}
                    className="animate-float-idle rounded-2xl border border-[var(--border-light)] bg-[var(--bg-hero-card)] p-3.5 shadow-[var(--shadow-card-light)] glass-surface"
                  >
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${layout.accent}`}
                      >
                        <IconComp className="h-4 w-4" strokeWidth={2} />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold tracking-wider uppercase text-[#DC2626]">
                          {card.badge}
                        </span>
                        <p className="text-xs lg:text-[13px] font-bold leading-snug">
                          <BidiText text={card.title} />
                        </p>
                        <p
                          className="mt-0.5 text-[11px] leading-snug"
                          style={{ color: "var(--text-light-muted)" }}
                        >
                          <BidiText text={card.subtitle} />
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Micro Meta Corners (Desktop Reference A) */}
          <div className="hidden md:flex pointer-events-none absolute bottom-5 inset-x-0 items-end justify-between text-[11px] font-medium z-20">
            <div style={{ color: "var(--text-light-muted)" }}>
              <span className="block h-px w-6 bg-current mb-2 opacity-50" />
              <span>{t.bottomMetaLeft}</span>
            </div>
            <div className="text-end" style={{ color: "var(--text-light-muted)" }}>
              <span className="ms-auto block text-base text-[var(--text-light-primary)] mb-1">✦</span>
              <span className="whitespace-pre-line">{t.bottomMetaRight}</span>
            </div>
          </div>
        </div>

        {/* Mobile/Small Tablet Clean 2x3 Orbit Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-10 pt-4 md:hidden">
          {t.orbitCards.map((card, i) => {
            const layout = orbitLayoutDesktop[i];
            const IconComp = layout.icon;
            return (
              <div
                key={card.title}
                className="rounded-2xl border border-[var(--border-light)] bg-[var(--bg-hero-card)] p-3.5 shadow-sm glass-surface flex items-center gap-3"
              >
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${layout.accent}`}
                >
                  <IconComp className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] font-bold tracking-wider uppercase text-[#DC2626]">
                    {card.badge}
                  </span>
                  <p className="text-sm font-bold leading-tight">
                    <BidiText text={card.title} />
                  </p>
                  <p className="text-xs" style={{ color: "var(--text-light-muted)" }}>
                    <BidiText text={card.subtitle} />
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
