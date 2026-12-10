"use client";

import React, { useEffect } from "react";
import { FileText, X } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import { LtrToken } from "@/components/LtrToken";

export function CvNoticeModal() {
  const { lang, cvMissingLang, setCvMissingLang } = usePortfolio();
  const t = translations[lang].footer;

  useEffect(() => {
    if (!cvMissingLang) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCvMissingLang(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cvMissingLang, setCvMissingLang]);

  if (!cvMissingLang) return null;

  const targetFilename =
    cvMissingLang === "en"
      ? "Abdulwahab_Mahmoud_ATS_CV_EN_Final.pdf"
      : "Abdulwahab_Mahmoud_ATS_CV_AR_Final.pdf";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.cvMissingTitle}
      onClick={() => setCvMissingLang(null)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl border border-white/15 bg-[#121216] p-6 text-white shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#DC2626]">
            <FileText className="h-4 w-4" />
            {t.cvMissingTitle}
          </span>
          <button
            type="button"
            onClick={() => setCvMissingLang(null)}
            aria-label={t.closeLabel}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-[#DC2626]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          {t.cvMissingBody}
        </p>

        <div className="mt-4 rounded-xl border border-white/10 bg-black/50 p-3 text-xs font-mono text-emerald-400 break-all">
          <LtrToken>/public/cv/{targetFilename}</LtrToken>
        </div>
      </div>
    </div>
  );
}
