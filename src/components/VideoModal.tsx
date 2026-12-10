"use client";

import React, { useEffect } from "react";
import { ArrowUpRight, Film, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import { LtrToken } from "@/components/LtrToken";
import { withBasePath } from "@/lib/assetPath";

export function VideoModal() {
  const { lang, activeVideo, closeVideo } = usePortfolio();
  const t = translations[lang].modals;

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo, closeVideo]);

  if (!activeVideo) return null;

  const copy = activeVideo.copy[lang];
  const isVertical = activeVideo.aspect === "9:16";
  const hasStream = Boolean(
    activeVideo.youtubeId || activeVideo.driveFileId || activeVideo.mp4Url
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
      onClick={closeVideo}
      style={{ overscrollBehavior: "contain" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full ${
          isVertical && hasStream ? "max-w-md" : "max-w-4xl"
        } rounded-3xl border border-white/15 bg-[#0F0F13] p-4 sm:p-6 text-white shadow-2xl`}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#DC2626]">
              <span>{copy.badge}</span>
              <span>•</span>
              <LtrToken>{activeVideo.aspect}</LtrToken>
            </span>
            <h3 className="font-display mt-1 text-lg sm:text-2xl font-bold leading-snug">
              {copy.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={closeVideo}
            aria-label={t.close}
            className="press-scale inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white hover:bg-[#DC2626] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Video Stage */}
        <div
          className={`mt-4 w-full overflow-hidden rounded-2xl bg-black ${
            isVertical && hasStream ? "aspect-[9/16] max-h-[70dvh] mx-auto" : "aspect-video"
          }`}
        >
          {activeVideo.youtubeId ? (
            <iframe
              src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
              title={copy.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : activeVideo.driveFileId ? (
            <iframe
              src={`https://drive.google.com/file/d/${activeVideo.driveFileId}/preview`}
              title={copy.title}
              allow="autoplay"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : activeVideo.mp4Url ? (
            <video
              src={withBasePath(activeVideo.mp4Url)}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center p-6 sm:p-10 text-center overflow-hidden">
              {activeVideo.thumbnailUrl && (
                <img
                  src={withBasePath(activeVideo.thumbnailUrl)}
                  alt={copy.title}
                  className="absolute inset-0 h-full w-full object-cover opacity-30 blur-[2px]"
                />
              )}
              <div className="relative z-10 max-w-md rounded-2xl border border-white/15 bg-black/75 p-6 backdrop-blur-md">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#DC2626]/20 text-[#DC2626] mb-3">
                  <Film className="h-6 w-6" />
                </span>
                <p className="font-display text-base sm:text-lg font-bold">
                  {t.embedNoticeTitle}
                </p>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                  {t.embedNoticeDesc}
                </p>
                <a
                  href="https://www.youtube.com/@sky3dx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="press-scale mt-5 inline-flex items-center gap-2 rounded-full bg-[#DC2626] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#b91c1c]"
                >
                  <span>{t.openYoutubeChannel}</span>
                  <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer Case-Study Info */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs text-slate-300">
          <p className="max-w-2xl leading-relaxed">{copy.execution}</p>
          <div className="flex flex-wrap gap-1.5 shrink-0">
            {activeVideo.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
