"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import { getGalleryDesigns } from "@/data/designs";
import { withBasePath } from "@/lib/assetPath";

export function DesignLightbox() {
  const { lang, activeDesign, openDesign, closeDesign } = usePortfolio();
  const t = translations[lang].modals;

  const [zoomedId, setZoomedId] = useState<string | null>(null);
  const allDesigns = useMemo(() => getGalleryDesigns(), []);

  const currentIdx = activeDesign
    ? allDesigns.findIndex((d) => d.id === activeDesign.id)
    : -1;

  const zoomed = Boolean(activeDesign && zoomedId === activeDesign.id);
  const toggleZoom = () => {
    if (!activeDesign) return;
    setZoomedId((prev) => (prev === activeDesign.id ? null : activeDesign.id));
  };

  useEffect(() => {
    if (!activeDesign) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDesign();
      if (e.key === "ArrowRight" && currentIdx >= 0) {
        const next = allDesigns[(currentIdx + 1) % allDesigns.length];
        openDesign(next);
      }
      if (e.key === "ArrowLeft" && currentIdx >= 0) {
        const prev =
          allDesigns[(currentIdx + allDesigns.length - 1) % allDesigns.length];
        openDesign(prev);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDesign, allDesigns, closeDesign, currentIdx, openDesign]);

  if (!activeDesign) return null;

  const copy = activeDesign.copy[lang];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      onClick={closeDesign}
      style={{ overscrollBehavior: "contain" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-md overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-5xl rounded-3xl border border-white/15 bg-[#0F0F13] p-4 sm:p-6 text-white shadow-2xl"
      >
        {/* Top Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
          <div className="min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
              {copy.badge}
            </span>
            <h3 className="font-display text-lg sm:text-2xl font-bold leading-snug">
              {copy.title}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleZoom}
              className="press-scale inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold hover:bg-white/10"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="h-4 w-4" />
                  <span>{t.zoomOut}</span>
                </>
              ) : (
                <>
                  <ZoomIn className="h-4 w-4" />
                  <span>{t.zoomIn}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={closeDesign}
              aria-label={t.close}
              className="press-scale inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 hover:bg-[#DC2626] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Artwork Preview Stage */}
        <div className="relative mt-4 flex items-center justify-center overflow-auto rounded-2xl bg-black/70 max-h-[70dvh] p-3">
          <img
            src={withBasePath(activeDesign.src)}
            alt={copy.title}
            onClick={toggleZoom}
            className={`max-h-[64dvh] w-auto rounded-xl object-contain transition-transform duration-300 cursor-zoom-in ${
              zoomed ? "scale-150 cursor-zoom-out" : "scale-100"
            }`}
          />
        </div>

        {/* Bottom Caption + Prev/Next */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/10">
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
            {copy.brief}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (currentIdx < 0) return;
                openDesign(
                  allDesigns[
                    (currentIdx + allDesigns.length - 1) % allDesigns.length
                  ]
                );
              }}
              aria-label={t.prev}
              className="press-scale inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4 rtl:rotate-180" />
              <span>{t.prev}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                if (currentIdx < 0) return;
                openDesign(allDesigns[(currentIdx + 1) % allDesigns.length]);
              }}
              aria-label={t.next}
              className="press-scale inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold hover:bg-white/10"
            >
              <span>{t.next}</span>
              <ChevronRight className="h-4 w-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
