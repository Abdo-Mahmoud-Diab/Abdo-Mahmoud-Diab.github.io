"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, FileDown, Mail, MapPin, MessageCircle } from "lucide-react";
import { YoutubeMark } from "@/components/YoutubeMark";
import { usePortfolio, type Lang } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import mediaManifest from "@/data/media-manifest.json";
import { LtrToken } from "@/components/LtrToken";
import { withBasePath } from "@/lib/assetPath";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function FooterContact() {
  const { lang, setCvMissingLang } = usePortfolio();
  const t = translations[lang].footer;
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) return;

      gsap.from(".footer-reveal", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
          once: true,
        },
      });
    },
    { scope: footerRef }
  );

  const handleCvDownload = (targetLang: Lang) => {
    const fileUrl = targetLang === "en" ? mediaManifest.cv.en : mediaManifest.cv.ar;
    if (!fileUrl) {
      setCvMissingLang(targetLang);
      return;
    }
    const anchor = document.createElement("a");
    anchor.href = withBasePath(fileUrl);
    anchor.download =
      targetLang === "en"
        ? "Abdulwahab_Mahmoud_ATS_CV_EN_Final.pdf"
        : "Abdulwahab_Mahmoud_ATS_CV_AR_Final.pdf";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full overflow-hidden pt-20 pb-12 text-[var(--text-dark-primary)]"
      style={{ backgroundColor: "var(--bg-footer)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Bold Closing CTA */}
        <div className="footer-reveal max-w-4xl">
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.03] text-white">
            {t.headline}
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-lg text-[var(--text-dark-muted)]">
            {t.subline}
          </p>
        </div>

        {/* Direct Contact Channels */}
        <div className="footer-reveal mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
          <a
            href="https://wa.me/201557796150"
            target="_blank"
            rel="noopener noreferrer"
            className="press-scale group rounded-3xl border border-white/15 bg-[#DC2626] p-6 text-white shadow-lg hover:bg-[#b91c1c] transition-colors duration-200 flex flex-col justify-between min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                <MessageCircle className="h-4 w-4" />
                {t.whatsappLabel}
              </span>
              <ArrowUpRight className="h-5 w-5 rtl:-scale-x-100 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
            <p className="font-display mt-5 text-xl sm:text-2xl font-extrabold">
              <LtrToken>+20 155 779 6150</LtrToken>
            </p>
          </a>

          <a
            href="mailto:xgabdogx@gmail.com"
            className="press-scale group rounded-3xl border border-white/12 bg-white/[0.04] p-6 text-white hover:bg-white/[0.08] transition-colors duration-200 flex flex-col justify-between min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-dark-muted)]">
                <Mail className="h-4 w-4 text-[#DC2626]" />
                {t.emailLabel}
              </span>
              <ArrowUpRight className="h-5 w-5 text-white/60 rtl:-scale-x-100" />
            </div>
            <p className="font-display mt-5 text-lg sm:text-xl font-bold break-all">
              <LtrToken>xgabdogx@gmail.com</LtrToken>
            </p>
          </a>

          <a
            href="https://www.youtube.com/@sky3dx"
            target="_blank"
            rel="noopener noreferrer"
            className="press-scale group rounded-3xl border border-white/12 bg-white/[0.04] p-6 text-white hover:bg-white/[0.08] transition-colors duration-200 flex flex-col justify-between min-h-[140px]"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--text-dark-muted)]">
                <YoutubeMark className="h-4 w-4 text-[#DC2626]" />
                {t.youtubeLabel}
              </span>
              <ArrowUpRight className="h-5 w-5 text-white/60 rtl:-scale-x-100" />
            </div>
            <p className="font-display mt-5 text-lg sm:text-xl font-bold">
              <LtrToken>youtube.com/@sky3dx</LtrToken>
            </p>
          </a>
        </div>

        {/* CV Download Buttons & Location Row */}
        <div className="footer-reveal mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-y border-white/10 py-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => handleCvDownload("en")}
              className="press-scale inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white hover:text-[#0A0A0C] transition-colors duration-150"
            >
              <FileDown className="h-4 w-4" />
              <span>{t.cvEnLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => handleCvDownload("ar")}
              className="press-scale inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-white hover:text-[#0A0A0C] transition-colors duration-150"
            >
              <FileDown className="h-4 w-4" />
              <span>{t.cvArLabel}</span>
            </button>
          </div>

          <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[var(--text-dark-muted)]">
            <MapPin className="h-4 w-4 shrink-0 text-[#DC2626]" />
            <span>
              <strong className="text-white/90">{t.locationLabel}:</strong>{" "}
              {t.locationValue}
            </span>
          </div>
        </div>

        <p className="mt-6 text-xs text-[var(--text-dark-muted)]">{t.copyright}</p>
      </div>
    </footer>
  );
}
