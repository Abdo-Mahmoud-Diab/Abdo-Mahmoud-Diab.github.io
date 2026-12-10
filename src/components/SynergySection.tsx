"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Cpu, Film, Sparkles } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import mediaManifest from "@/data/media-manifest.json";
import { withBasePath } from "@/lib/assetPath";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function SynergySection() {
  const { lang, theme } = usePortfolio();
  const t = translations[lang].synergy;

  const sectionRef = useRef<HTMLElement>(null);
  const handsWrapRef = useRef<HTMLDivElement>(null);

  const aiHandSrc = withBasePath(
    mediaManifest.assets.aiHandLeft || "/assets/ai-hand-left.png"
  );
  const humanHandSrc = withBasePath(
    mediaManifest.assets.humanHandRight || "/assets/human-hand-right.png"
  );

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !handsWrapRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: handsWrapRef.current,
            start: "top 82%",
            end: "center 45%",
            scrub: 1.2,
          },
        });

        tl.fromTo(
          ".synergy-hand-left",
          { xPercent: -26, opacity: 0.72 },
          { xPercent: 0, opacity: 1, ease: "power2.out" },
          0
        )
          .fromTo(
            ".synergy-hand-right",
            { xPercent: 26, opacity: 0.72 },
            { xPercent: 0, opacity: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            ".synergy-spark",
            { opacity: 0.15, scale: 0.55 },
            { opacity: 1, scale: 1.2, ease: "power2.out" },
            0.25
          );
      });

      mm.add("(max-width: 767px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: handsWrapRef.current,
            start: "top 88%",
            end: "center 55%",
            scrub: 0.8,
          },
        });

        tl.fromTo(
          ".synergy-hand-left",
          { xPercent: -12, opacity: 0.8 },
          { xPercent: 0, opacity: 1, ease: "power1.out" },
          0
        )
          .fromTo(
            ".synergy-hand-right",
            { xPercent: 12, opacity: 0.8 },
            { xPercent: 0, opacity: 1, ease: "power1.out" },
            0
          )
          .fromTo(
            ".synergy-spark",
            { opacity: 0.3, scale: 0.75 },
            { opacity: 1, scale: 1.1, ease: "power1.out" },
            0.2
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const stepIcons = [Sparkles, Cpu, Film];

  return (
    <section
      id="synergy"
      ref={sectionRef}
      className="relative w-full overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-28 border-b border-[var(--border-light)] scroll-mt-24"
      style={{
        backgroundColor: "var(--bg-synergy)",
        color: "var(--text-light-primary)",
      }}
    >
      {/* Fine Architectural SVG Orbital Ellipses & 4-Point Crosshairs (Reference C) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
        preserveAspectRatio="xMidYMid slice"
      >
        <ellipse
          cx="720"
          cy="430"
          rx="540"
          ry="165"
          transform="rotate(-9 720 430)"
          stroke="var(--svg-hairline)"
          strokeWidth="1"
        />
        <ellipse
          cx="720"
          cy="435"
          rx="410"
          ry="120"
          transform="rotate(8 720 435)"
          stroke="var(--svg-hairline)"
          strokeWidth="1"
        />
        <line
          x1="720"
          y1="305"
          x2="720"
          y2="565"
          stroke="var(--svg-hairline)"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Micro Kicker + Bold Reference C Headline */}
        <div className="mx-auto max-w-4xl text-center">
          <p
            className="text-[11px] sm:text-xs font-bold tracking-[0.26em] uppercase"
            style={{ color: "var(--text-light-muted)" }}
          >
            {t.kicker}
          </p>

          <h2 className="font-display mt-3 text-4xl sm:text-6xl lg:text-[4.4rem] font-extrabold tracking-tight leading-[1.03]">
            {t.headlinePrefix}{" "}
            <span className="text-[#DC2626]">{t.headlineAccent}</span>
          </h2>

          <p
            className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed"
            style={{ color: "var(--text-light-muted)" }}
          >
            {t.subcopy}
          </p>
        </div>

        {/* Scroll-Driven Hands Convergence Stage (Forced LTR physical geometry) */}
        <div
          ref={handsWrapRef}
          dir="ltr"
          className="relative mx-auto mt-8 sm:mt-10 max-w-6xl min-h-[240px] sm:min-h-[340px] lg:min-h-[390px] flex items-center justify-between overflow-hidden select-none"
        >
          {/* Left & Right Architectural Micro Notes (Desktop Reference C) */}
          <div
            className="hidden md:block absolute bottom-6 left-2 text-[10px] font-bold tracking-[0.2em] uppercase leading-relaxed whitespace-pre-line"
            style={{ color: "var(--text-light-muted)" }}
          >
            {t.leftNote}
          </div>

          <div
            className="hidden md:flex absolute top-2 right-2 items-start gap-2.5 text-[10px] font-bold tracking-[0.2em] uppercase"
            style={{ color: "var(--text-light-muted)" }}
          >
            <span className="text-sm leading-none text-[#DC2626]">✦</span>
            <div className="space-y-1">
              {t.rightNote.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </div>
          </div>

          {/* Left Robotic AI Hand */}
          <div className="synergy-hand-left w-[48%] sm:w-[46%] flex justify-start pointer-events-none">
            <img
              src={aiHandSrc}
              alt="Robotic AI hand representing generative production speed"
              className={`w-full h-auto max-h-[310px] object-contain object-left ${
                theme !== "editorial-cinema" ? "contrast-[1.06] brightness-105" : ""
              }`}
            />
          </div>

          {/* Center Ignition Spark */}
          <div
            aria-hidden="true"
            className={`synergy-spark absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center z-20 ${
              theme !== "editorial-cinema" ? "mix-blend-screen" : ""
            }`}
          >
            <div className="h-24 w-24 sm:h-32 sm:w-32 rounded-full bg-[radial-gradient(circle,rgba(220,38,38,0.5)_0%,rgba(220,38,38,0.14)_40%,transparent_72%)] blur-md" />
            <span className="absolute text-2xl sm:text-3xl text-[#DC2626] drop-shadow-[0_0_16px_rgba(220,38,38,0.9)]">
              ✦
            </span>
          </div>

          {/* Right Human Hand */}
          <div className="synergy-hand-right w-[48%] sm:w-[46%] flex justify-end pointer-events-none">
            <img
              src={humanHandSrc}
              alt="Human hand representing editorial creative direction"
              className={`w-full h-auto max-h-[310px] object-contain object-right ${
                theme !== "editorial-cinema" ? "contrast-[1.06] brightness-105" : ""
              }`}
            />
          </div>
        </div>

        {/* 3-Step AI + Human Workflow Strip */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {t.steps.map((step, i) => {
            const Icon = stepIcons[i];
            return (
              <div
                key={step.num}
                className="rounded-3xl border border-[var(--border-light)] bg-[var(--bg-hero-card)] p-6 shadow-sm glass-surface"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-extrabold tracking-widest text-[#DC2626]">
                    {step.num}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#DC2626]/10 text-[#DC2626]">
                    <Icon className="h-4 w-4" strokeWidth={2} />
                  </span>
                </div>
                <h3 className="font-display mt-3 text-lg font-bold">
                  {step.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--text-light-muted)" }}
                >
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Verified Tools Bar (Reference C Bottom Strip) */}
        <div className="mt-14 pt-8 border-t border-[var(--border-light)]">
          <p
            className="text-center text-[11px] font-bold tracking-[0.24em] uppercase mb-5"
            style={{ color: "var(--text-light-muted)" }}
          >
            {t.toolsHeader}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs sm:text-sm font-bold tracking-wide">
            {t.tools.map((tool, index) => (
              <React.Fragment key={tool}>
                <span className="opacity-85 hover:opacity-100 hover:text-[#DC2626] transition-colors duration-150">
                  {tool}
                </span>
                {index < t.tools.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block h-3.5 w-px bg-current opacity-20"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
