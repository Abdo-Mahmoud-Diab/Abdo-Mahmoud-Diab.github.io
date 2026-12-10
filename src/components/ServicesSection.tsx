"use client";

import React from "react";
import { Check, Sparkles } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";

export function ServicesSection() {
  const { lang } = usePortfolio();
  const t = translations[lang].services;

  return (
    <section
      id="services"
      className="relative w-full pt-24 pb-20 sm:pt-28 sm:pb-28 border-b border-[var(--border-light)] scroll-mt-24"
      style={{
        backgroundColor: "var(--bg-services)",
        color: "var(--text-light-primary)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] uppercase text-[#DC2626]">
            <Sparkles className="h-3.5 w-3.5" />
            {t.kicker}
          </span>
          <h2 className="font-display mt-2 text-3xl sm:text-5xl font-bold tracking-tight">
            {t.heading}
          </h2>
          <p
            className="mt-3 text-sm sm:text-base leading-relaxed"
            style={{ color: "var(--text-light-muted)" }}
          >
            {t.subheading}
          </p>
        </div>

        {/* 3 Service Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.cards.map((card) => (
            <div
              key={card.num}
              className="hover-lift flex flex-col justify-between rounded-3xl border border-[var(--border-light)] bg-[var(--bg-hero-card)] p-7 shadow-[var(--shadow-card-light)] glass-surface"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-extrabold text-[#DC2626]">
                    {card.num}
                  </span>
                  <span className="rounded-full border border-[var(--border-light)] px-3 py-1 text-[11px] font-semibold">
                    {card.tag}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-xl sm:text-2xl font-bold leading-snug">
                  {card.title}
                </h3>

                <p
                  className="mt-3 text-sm leading-relaxed"
                  style={{ color: "var(--text-light-muted)" }}
                >
                  {card.desc}
                </p>
              </div>

              <ul className="mt-6 space-y-2.5 pt-5 border-t border-[var(--border-light)]">
                {card.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <Check
                      className="h-4 w-4 shrink-0 text-[#DC2626] mt-0.5"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Availability Strip */}
        <div className="mt-10 rounded-3xl border border-[var(--border-light)] bg-[var(--bg-hero-card)] p-5 sm:p-6 shadow-sm glass-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#DC2626]">
            {t.availabilityLabel}
          </span>
          <div className="flex flex-wrap gap-2.5">
            {t.availabilityTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] px-4 py-1.5 text-xs sm:text-sm font-semibold"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
