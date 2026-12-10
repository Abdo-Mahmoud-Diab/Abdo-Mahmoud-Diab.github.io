"use client";

import React from "react";
import { ArrowUpRight, GraduationCap, Zap } from "lucide-react";
import { YoutubeMark } from "@/components/YoutubeMark";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import { LtrToken } from "@/components/LtrToken";

export function SkyProofSection() {
  const { lang } = usePortfolio();
  const t = translations[lang].sky;

  return (
    <section
      id="sky"
      className="relative w-full pt-24 pb-20 sm:pt-28 sm:pb-28 text-[var(--text-dark-primary)] scroll-mt-24"
      style={{ backgroundColor: "var(--bg-sky)" }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main SKY Channel Bento Card */}
          <div className="lg:col-span-7 rounded-[2rem] border border-[var(--border-dark)] bg-[var(--sky-card-bg)] p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden glass-surface">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -end-24 h-72 w-72 rounded-full bg-[#DC2626]/20 blur-3xl"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#DC2626]/15 px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase text-red-400 ring-1 ring-[#DC2626]/30">
                  <YoutubeMark className="h-3.5 w-3.5" />
                  {t.badge}
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white/90">
                  <LtrToken>{t.handle}</LtrToken>
                </span>
              </div>

              <h2 className="font-display mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white">
                {t.title}
              </h2>

              <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-dark-muted)]">
                {t.description}
              </p>

              {/* Verified Channel Numbers */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {t.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 min-w-0"
                  >
                    <p className="text-2xl xl:text-[1.65rem] font-extrabold tracking-tight tabular-nums text-white">
                      <LtrToken>{stat.value}</LtrToken>
                    </p>
                    <p className="mt-1 text-xs font-medium text-[var(--text-dark-muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/10">
              <a
                href="https://www.youtube.com/@sky3dx"
                target="_blank"
                rel="noopener noreferrer"
                className="press-scale inline-flex items-center gap-2 rounded-full bg-[#DC2626] ps-6 pe-5 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#b91c1c] transition-colors duration-200"
              >
                <YoutubeMark className="h-4 w-4" />
                <span>{t.cta}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </a>
            </div>
          </div>

          {/* Right Column: Dual Business + Craft Edge */}
          <div className="lg:col-span-5 rounded-[2rem] border border-[var(--border-dark)] bg-[var(--sky-card-alt)] p-7 sm:p-9 flex flex-col justify-between glass-surface">
            <div>
              <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#0D9488]">
                {t.advantageTitle}
              </span>

              <div className="mt-6 space-y-5">
                {t.advantageItems.map((item, idx) => {
                  const Icon = idx === 0 ? GraduationCap : Zap;
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DC2626]/15 text-[#DC2626]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="font-display text-base sm:text-lg font-bold text-white">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[var(--text-dark-muted)]">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-[#DC2626]/15 via-transparent to-[#0D9488]/15 p-4 text-xs text-white/80">
              <LtrToken>youtube.com/@sky3dx</LtrToken>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
