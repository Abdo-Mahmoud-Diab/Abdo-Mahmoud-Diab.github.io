"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, CheckCircle2, Play } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import { videoProjects } from "@/data/projects";
import { LtrToken } from "@/components/LtrToken";
import { BidiText } from "@/components/BidiText";
import { withBasePath } from "@/lib/assetPath";

gsap.registerPlugin(useGSAP);

export function EditorialReelsSection() {
  const { lang, openVideo } = usePortfolio();
  const t = translations[lang].reels;

  const [activeIndex, setActiveIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeTab = t.tabs[activeIndex];
  const prevTab = t.tabs[(activeIndex + t.tabs.length - 1) % t.tabs.length];
  const nextTab = t.tabs[(activeIndex + 1) % t.tabs.length];

  const activeProject =
    videoProjects.find((p) => p.id === activeTab.projectId) ?? videoProjects[0];

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced || !stageRef.current) return;

      gsap.fromTo(
        stageRef.current,
        { opacity: 0.4, y: 12, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, ease: "power2.out" }
      );
    },
    { dependencies: [activeIndex, lang] }
  );

  return (
    <section
      id="reels"
      className="relative w-full overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-28 border-y border-[var(--border-light)] scroll-mt-24"
      style={{
        backgroundColor: "var(--bg-editorial)",
        color: "var(--text-light-primary)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        {/* Giant Split Typography Header (Reference B White Section) */}
        <div className="flex flex-col gap-3">
          <div className="flex items-start justify-between gap-4">
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.95] uppercase">
              {t.topLeft}
            </h2>

            {/* Rotating Circular Badge */}
            <div
              aria-hidden="true"
              className="hidden sm:flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[var(--border-light)] relative"
            >
              <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
                <defs>
                  <path
                    id="reelsStampPath"
                    d="M 50, 50 m -34, 0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0"
                  />
                </defs>
                <text
                  className="fill-current text-[8.5px] font-bold tracking-[0.2em]"
                  style={{ color: "var(--text-light-primary)" }}
                >
                  <textPath href="#reelsStampPath">{t.stampText}</textPath>
                </text>
              </svg>
              <span className="absolute h-3 w-3 rounded-full bg-[#DC2626]" />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p
              className="max-w-md text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--text-light-muted)" }}
            >
              {t.subline}
            </p>
            <p className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight uppercase text-[#DC2626] md:text-end">
              {t.topRight}
            </p>
          </div>
        </div>

        {/* Numbered Interactive Index Tabs (01 / 02 / 03 / 04) */}
        <div
          role="tablist"
          aria-label="Spotlight reel index"
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-[var(--border-light)]"
        >
          {t.tabs.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.index}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`press-scale flex items-center justify-between gap-3 px-4 py-4 text-start transition-colors duration-150 border-b lg:border-b-0 lg:border-e last:border-e-0 border-[var(--border-light)] ${
                  isActive
                    ? "bg-[var(--active-pill-bg)] text-[var(--active-pill-text)]"
                    : "hover:bg-[var(--hover-surface)]"
                }`}
              >
                <div className="min-w-0">
                  <span
                    className={`block font-display text-xs font-bold ${
                      isActive ? "text-[#DC2626]" : "opacity-55"
                    }`}
                  >
                    {tab.index}
                  </span>
                  <span className="mt-0.5 block truncate text-xs sm:text-sm font-bold">
                    {tab.title}
                  </span>
                </div>
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${
                    isActive ? "bg-[#DC2626]" : "bg-current opacity-20"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Centerpiece: Dark Floating 9:16 Vertical Phone Card Flanked by 2 Side Cards */}
        <div
          ref={stageRef}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          {/* Left Side Preview Card + Breakdown Bullets */}
          <div className="lg:col-span-4 space-y-5 order-2 lg:order-1">
            <div className="rounded-3xl border border-[var(--border-light)] p-5 bg-[var(--bg-hero-card)] shadow-sm">
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#DC2626]">
                {t.breakdownLabel}
              </span>
              <h3 className="font-display mt-1.5 text-xl font-bold">
                {activeTab.title}
              </h3>
              <p
                className="mt-2 text-sm leading-relaxed"
                style={{ color: "var(--text-light-muted)" }}
              >
                <BidiText text={activeTab.summary} />
              </p>

              <ul className="mt-4 space-y-2.5">
                {activeTab.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[#DC2626] mt-0.5"
                      strokeWidth={2}
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subtle Left Flank Preview Switcher */}
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (activeIndex + t.tabs.length - 1) % t.tabs.length
                )
              }
              className="hidden lg:flex w-full items-center justify-between rounded-2xl border border-[var(--border-light)] p-4 opacity-75 hover:opacity-100 transition-opacity text-start"
            >
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#DC2626]">
                  <ArrowLeft className="h-3 w-3 rtl:rotate-180" />
                  <span>{prevTab.index}</span>
                </span>
                <p className="text-xs font-bold">{prevTab.title}</p>
              </div>
              <span className="text-xs opacity-60">{prevTab.metricValue}</span>
            </button>
          </div>

          {/* Center 9:16 Dark Floating Vertical Showcase Card */}
          <div className="lg:col-span-4 flex justify-center order-1 lg:order-2">
            <div className="w-full max-w-[300px] rounded-[2.2rem] bg-[#0A0A0C] p-3 text-white shadow-[0_32px_70px_-18px_rgba(0,0,0,0.45)] ring-1 ring-white/15">
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[1.6rem] bg-[#141418]">
                {activeProject.thumbnailUrl && (
                  <img
                    src={withBasePath(activeProject.thumbnailUrl)}
                    alt={activeTab.title}
                    className="h-full w-full object-cover opacity-85"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40" />

                {/* Top Phone Notch & Index Pill */}
                <div className="absolute top-3 inset-x-3 flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-2.5 py-1 text-[10px] font-bold tracking-wider backdrop-blur-md">
                    <LtrToken>9:16</LtrToken>
                  </span>
                  <span className="rounded-full bg-[#DC2626] px-2.5 py-1 text-[10px] font-bold">
                    {activeTab.index}
                  </span>
                </div>

                {/* Center Play Action */}
                <button
                  type="button"
                  onClick={() => openVideo(activeProject)}
                  aria-label={`${t.watchReel}: ${activeTab.title}`}
                  className="press-scale group absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-5"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#0A0A0C] shadow-2xl transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-6 w-6 fill-current translate-x-[2px]" />
                  </span>
                  <span className="rounded-full bg-black/60 px-4 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur-md">
                    {t.watchReel}
                  </span>
                </button>

                {/* Bottom Phone Card Meta */}
                <div className="pointer-events-none absolute bottom-4 inset-x-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-red-400">
                    {activeTab.category}
                  </p>
                  <p className="font-display mt-0.5 text-lg font-bold leading-tight">
                    {activeTab.title}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Metric & Tools Card + Next Flank Card */}
          <div className="lg:col-span-4 space-y-5 order-3">
            <div className="rounded-3xl border border-[var(--border-light)] p-5 bg-[var(--bg-hero-card)] shadow-sm">
              <div className="flex items-baseline justify-between border-b border-[var(--border-light)] pb-4">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: "var(--text-light-muted)" }}
                >
                  {activeTab.metricLabel}
                </span>
                <span className="font-display text-2xl font-extrabold text-[#DC2626]">
                  <LtrToken>{activeTab.metricValue}</LtrToken>
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {activeTab.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-[var(--border-light)] px-3 py-1 text-xs font-semibold"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((activeIndex + 1) % t.tabs.length)}
              className="hidden lg:flex w-full items-center justify-between rounded-2xl border border-[var(--border-light)] p-4 opacity-75 hover:opacity-100 transition-opacity text-start"
            >
              <div>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#DC2626]">
                  <span>{nextTab.index}</span>
                  <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                </span>
                <p className="text-xs font-bold">{nextTab.title}</p>
              </div>
              <span className="text-xs opacity-60">{nextTab.metricValue}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
