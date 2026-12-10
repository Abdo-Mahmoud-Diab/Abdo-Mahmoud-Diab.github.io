"use client";

import React, { useMemo, useState } from "react";
import { Expand, Layers } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import { getGalleryDesigns, type DesignCategory } from "@/data/designs";
import { withBasePath } from "@/lib/assetPath";

export function DesignGallerySection() {
  const { lang, openDesign } = usePortfolio();
  const t = translations[lang].gallery;

  const [filter, setFilter] = useState<"all" | DesignCategory>("all");

  const allDesigns = useMemo(() => getGalleryDesigns(), []);

  const visibleDesigns = useMemo(() => {
    if (filter === "all") return allDesigns;
    return allDesigns.filter((item) => item.category === filter);
  }, [allDesigns, filter]);

  return (
    <section
      id="designs"
      className="relative w-full pt-24 pb-20 sm:pt-28 sm:pb-28 border-b border-[var(--border-light)] scroll-mt-24"
      style={{
        backgroundColor: "var(--bg-gallery)",
        color: "var(--text-light-primary)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-light)]">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#DC2626]">
              <Layers className="h-3.5 w-3.5" />
              {t.kicker}
            </span>
            <h2 className="font-display mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
              {t.heading}
            </h2>
            <p
              className="mt-3 max-w-2xl text-sm sm:text-base leading-relaxed"
              style={{ color: "var(--text-light-muted)" }}
            >
              {t.subheading}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Photoshop graphic designs"
            className="flex flex-wrap items-center gap-2"
          >
            {t.filters.map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(item.id as "all" | DesignCategory)}
                  className={`press-scale rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors duration-150 ${
                    active
                      ? "bg-[var(--active-pill-bg)] text-[var(--active-pill-text)]"
                      : "border border-[var(--border-light)] bg-transparent hover:bg-[var(--hover-surface)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Cards */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleDesigns.map((design) => {
            const copy = design.copy[lang];
            const aspectClass =
              design.aspect === "16:9"
                ? "aspect-video sm:col-span-2"
                : design.aspect === "9:16"
                  ? "aspect-[3/4]"
                  : "aspect-[3/4]";

            return (
              <article
                key={design.id}
                className={`group hover-lift flex flex-col rounded-3xl border border-[var(--border-light)] bg-[var(--bg-hero-card)] p-3 shadow-[var(--shadow-card-light)] glass-surface ${
                  design.aspect === "16:9" ? "sm:col-span-2" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => openDesign(design)}
                  aria-label={`${t.inspectBtn}: ${copy.title}`}
                  className={`relative w-full overflow-hidden rounded-2xl bg-[#0A0A0C] ${aspectClass}`}
                >
                  <img
                    src={withBasePath(design.src)}
                    alt={copy.title}
                    className="h-full w-full object-cover content-img-light transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute top-3 start-3">
                    <span className="rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold text-white ring-1 ring-white/15 backdrop-blur-md">
                      {copy.badge}
                    </span>
                  </div>

                  <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-[#0F172A] shadow-lg transition-transform duration-200 group-hover:scale-105">
                    <Expand className="h-3.5 w-3.5" />
                    <span>{t.inspectBtn}</span>
                  </span>
                </button>

                <div className="px-2 pt-4 pb-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold leading-snug">
                      {copy.title}
                    </h3>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: "var(--text-light-muted)" }}
                    >
                      {copy.brief}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border-light)]">
                    {design.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-[var(--border-light)] px-2.5 py-0.5 text-[11px] font-medium"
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

        {/* Helpful Owner Drop-In Tip */}
        <p
          className="mt-8 text-center text-xs"
          style={{ color: "var(--text-light-muted)" }}
        >
          {t.dropHint}
        </p>
      </div>
    </section>
  );
}
