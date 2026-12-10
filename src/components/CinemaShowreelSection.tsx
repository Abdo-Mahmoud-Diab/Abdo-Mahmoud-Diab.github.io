"use client";

import React, { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Play } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import { videoProjects, type ProjectCategory } from "@/data/projects";
import { LtrToken } from "@/components/LtrToken";
import { BidiText } from "@/components/BidiText";
import { withBasePath } from "@/lib/assetPath";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CinemaShowreelSection() {
  const { lang, dir, openVideo } = usePortfolio();
  const t = translations[lang].cinema;

  const sectionRef = useRef<HTMLElement>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | ProjectCategory>("all");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return videoProjects;
    return videoProjects.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.fromTo(
        ".cinema-watermark",
        { xPercent: dir === "rtl" ? -10 : 10 },
        {
          xPercent: dir === "rtl" ? 12 : -12,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.from(".cinema-stat-badge", {
        y: 28,
        opacity: 0,
        scale: 0.94,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".cinema-stats-row",
          start: "top 85%",
          once: true,
        },
      });

      const counters = gsap.utils.toArray<HTMLElement>(".cinema-stat-value");
      counters.forEach((el) => {
        const targetVal = Number(el.dataset.target || 0);
        const finalText = el.dataset.final || "";
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: targetVal,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".cinema-stats-row",
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
          },
          onComplete: () => {
            el.textContent = finalText;
          },
        });
      });
    },
    { scope: sectionRef, dependencies: [dir] }
  );

  const marqueeStrip = t.marqueeItems.join("  ★  ") + "  ★  ";

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full overflow-hidden py-20 sm:py-28 text-[var(--text-dark-primary)]"
      style={{ backgroundColor: "var(--bg-cinema)" }}
    >
      {/* Giant Background Watermark (Scrubbed on Scroll — Reference B) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none overflow-hidden py-2"
      >
        <p className="cinema-watermark font-display text-[17vw] sm:text-[14vw] font-extrabold leading-none tracking-tighter whitespace-nowrap text-white/[0.06] text-center">
          {t.watermark}
        </p>
      </div>

      {/* Crimson Kinetic Marquee Ribbon (#DC2626 — Reference B) */}
      <div className="relative z-10 -mt-6 sm:-mt-10 bg-[#DC2626] py-3.5 sm:py-4 text-white overflow-hidden shadow-[0_12px_40px_rgba(220,38,38,0.28)]">
        <div
          className={`flex w-max whitespace-nowrap font-display text-xs sm:text-sm font-extrabold tracking-[0.16em] uppercase ${
            dir === "rtl" ? "animate-marquee-rtl" : "animate-marquee-ltr"
          }`}
        >
          <span className="px-4">{marqueeStrip}</span>
          <span className="px-4">{marqueeStrip}</span>
          <span className="px-4">{marqueeStrip}</span>
          <span className="px-4">{marqueeStrip}</span>
        </div>
      </div>

      {/* Circular Animated Stat Badges (Reference B Red/White/Dark Circles) */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 pt-14 sm:pt-18">
        <div className="cinema-stats-row grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-7 justify-items-center">
          {t.stats.map((stat) => {
            const styleClass =
              stat.variant === "white"
                ? "bg-white text-[#0A0A0C]"
                : stat.variant === "red"
                  ? "bg-[#DC2626] text-white shadow-[0_0_45px_rgba(220,38,38,0.38)]"
                  : stat.variant === "dark"
                    ? "bg-[#151519] text-white border border-white/15"
                    : "bg-transparent text-white border border-white/30";

            return (
              <div
                key={stat.label}
                className={`cinema-stat-badge flex h-36 w-36 sm:h-40 sm:w-40 flex-col items-center justify-center rounded-full p-4 text-center transition-transform duration-300 hover:scale-[1.03] ${styleClass}`}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">
                  <BidiText text={stat.sublabel} />
                </span>
                <span className="font-display mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">
                  <LtrToken>
                    <span
                      className="cinema-stat-value"
                      data-target={stat.value}
                      data-prefix={stat.prefix ?? ""}
                      data-suffix={stat.suffix}
                      data-final={stat.display ?? `${stat.value}${stat.suffix}`}
                    >
                      {stat.display ?? `${stat.value}${stat.suffix}`}
                    </span>
                  </LtrToken>
                </span>
                <span className="mt-1 text-xs font-semibold opacity-85">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Section Heading & Filter Tabs */}
        <div className="mt-16 sm:mt-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--border-dark)] pb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#DC2626]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#DC2626]" />
              {t.kicker}
            </span>
            <h2 className="font-display mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
              {t.heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-[var(--text-dark-muted)]">
              {t.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter video portfolio"
            className="flex flex-wrap items-center gap-2"
          >
            {t.filters.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveFilter(f.id as "all" | ProjectCategory)}
                  className={`press-scale rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? "bg-[#DC2626] text-white"
                      : "border border-white/15 bg-white/5 text-white/80 hover:bg-white/10"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Video Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const copy = project.copy[lang];
            const isVertical = project.aspect === "9:16";
            return (
              <article
                key={project.id}
                className="group hover-lift flex flex-col rounded-3xl border border-[var(--border-dark)] bg-[var(--bg-cinema-card)] p-3 shadow-[var(--shadow-card-dark)]"
              >
                {/* Aspect-Ratio-Aware Thumbnail Stage */}
                <button
                  type="button"
                  onClick={() => openVideo(project)}
                  aria-label={`${t.watchBtn}: ${copy.title}`}
                  className={`relative w-full overflow-hidden rounded-2xl bg-gradient-to-br ${project.accentGradient} ${
                    isVertical ? "aspect-[4/5]" : "aspect-video"
                  } text-start`}
                >
                  {project.thumbnailUrl ? (
                    <img
                      src={withBasePath(project.thumbnailUrl)}
                      alt={copy.title}
                      className="h-full w-full object-cover content-img-dark transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col justify-between p-5 bg-[radial-gradient(circle_at_top_right,rgba(220,38,38,0.22),transparent_60%)]">
                      <div className="flex items-center justify-between text-[11px] font-bold text-white/60">
                        <LtrToken>{project.aspect}</LtrToken>
                        <span className="h-2 w-2 rounded-full bg-[#DC2626]" />
                      </div>
                      <p className="font-display text-lg font-bold leading-snug text-white/90">
                        {copy.title}
                      </p>
                    </div>
                  )}

                  {/* Subtle Bottom Gradient & Floating Play Control */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                  <div className="absolute top-3 start-3">
                    <span className="inline-flex items-center rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold text-white ring-1 ring-white/15 backdrop-blur-md">
                      {copy.badge}
                    </span>
                  </div>

                  <div className="absolute top-3 end-3">
                    <span className="inline-flex items-center rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white/90 backdrop-blur-md">
                      <LtrToken>{project.aspect}</LtrToken>
                    </span>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="press-scale flex h-14 w-14 items-center justify-center rounded-full bg-[#DC2626] text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
                      <Play className="h-5 w-5 fill-current translate-x-[2px]" />
                    </span>
                  </div>
                </button>

                {/* Card Metadata & 2-Line Mini Case Study */}
                <div className="flex flex-1 flex-col justify-between px-2 pt-4 pb-2">
                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug text-white">
                      {copy.title}
                    </h3>
                    <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[var(--text-dark-muted)]">
                      <p>
                        <strong className="text-white/90">{t.goalLabel}:</strong>{" "}
                        {copy.goal}
                      </p>
                      <p>
                        <strong className="text-white/90">{t.executionLabel}:</strong>{" "}
                        <BidiText text={copy.execution} />
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/80"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
