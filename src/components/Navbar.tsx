"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Globe, Menu, Palette, X } from "lucide-react";
import { usePortfolio, type ThemeMode } from "@/context/PortfolioContext";
import { translations } from "@/data/translations";
import { scrollToSection } from "@/components/SmoothScrollProvider";

export function Navbar() {
  const { lang, toggleLang, theme, setTheme } = usePortfolio();
  const t = translations[lang].nav;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setThemeMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  const activeThemeLabel =
    t.themes.find((item) => item.id === theme)?.label ?? t.themes[0].label;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-10 pointer-events-none">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2">
        {/* Brand Monogram */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("hero");
          }}
          className="pointer-events-auto press-scale inline-flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-full border border-[var(--pill-border)] bg-[var(--pill-bg)] px-3 sm:px-4 py-2 text-[11px] sm:text-sm font-extrabold tracking-wide sm:tracking-wider text-[var(--pill-text)] shadow-sm glass-surface"
        >
          <span className="font-display">{t.brand}</span>
          <span
            className="h-2 w-2 rounded-full bg-[#DC2626]"
            aria-hidden="true"
          />
        </a>

        {/* Center Floating Glass Pill Navigation (Desktop) */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto hidden lg:flex items-center gap-1 rounded-full border border-[var(--pill-border)] bg-[var(--pill-bg)] p-1.5 shadow-sm glass-surface"
        >
          {t.links.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="press-scale rounded-full px-3.5 py-1.5 text-xs font-medium text-[var(--pill-text)]/80 hover:bg-[var(--hover-surface)] hover:text-[var(--pill-text)] transition-colors duration-150"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Utility & CTA Pill Controls */}
        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
          {/* Theme Switcher Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setThemeMenuOpen((prev) => !prev)}
              aria-expanded={themeMenuOpen}
              aria-label="Select visual theme"
              className="press-scale inline-flex h-9 sm:h-auto items-center justify-center gap-1.5 rounded-full border border-[var(--pill-border)] bg-[var(--pill-bg)] w-9 sm:w-auto sm:px-3 sm:py-2 text-xs font-semibold text-[var(--pill-text)] shadow-sm glass-surface"
            >
              <Palette className="h-3.5 w-3.5 text-[#DC2626]" strokeWidth={2} />
              <span className="hidden sm:inline">{activeThemeLabel}</span>
            </button>

            {themeMenuOpen && (
              <div
                role="menu"
                className="absolute end-0 mt-2 w-48 origin-top-right rounded-2xl border border-[var(--pill-border)] bg-[var(--drawer-bg)] p-1.5 shadow-2xl"
              >
                {t.themes.map((item) => {
                  const selected = item.id === theme;
                  return (
                    <button
                      key={item.id}
                      role="menuitemradio"
                      aria-checked={selected}
                      type="button"
                      onClick={() => {
                        setTheme(item.id as ThemeMode);
                        setThemeMenuOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-start text-xs font-medium transition-colors duration-150 ${
                        selected
                          ? "bg-[#DC2626] text-white"
                          : "text-[var(--pill-text)] hover:bg-[var(--hover-surface)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`h-2 w-2 rounded-full ${
                          item.id === "editorial-cinema"
                            ? "bg-[#FAF9F6] ring-1 ring-black/20"
                            : item.id === "dark-studio"
                              ? "bg-[#09090B] ring-1 ring-white/40"
                              : "bg-[#38BDF8]"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Language Toggle (AR / EN) */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle language"
            className="press-scale inline-flex h-9 sm:h-auto items-center gap-1 rounded-full border border-[var(--pill-border)] bg-[var(--pill-bg)] px-2.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-bold text-[var(--pill-text)] shadow-sm glass-surface"
          >
            <Globe className="h-3.5 w-3.5" strokeWidth={2} />
            <span>{t.langSwitchLabel}</span>
          </button>

          {/* Primary WhatsApp Pill CTA */}
          <a
            href="https://wa.me/201557796150"
            target="_blank"
            rel="noopener noreferrer"
            className="press-scale hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--active-pill-bg)] text-[var(--active-pill-text)] ps-4 pe-3.5 py-2 text-xs font-semibold shadow-sm hover:bg-[#DC2626] hover:text-white transition-colors duration-200"
          >
            <span>{t.whatsappCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" strokeWidth={2.2} />
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="press-scale inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full border border-[var(--pill-border)] bg-[var(--pill-bg)] text-[var(--pill-text)] shadow-sm glass-surface"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          style={{ overscrollBehavior: "contain", backgroundColor: "var(--drawer-bg)" }}
          className="pointer-events-auto lg:hidden mx-auto mt-3 max-w-md rounded-3xl border border-[var(--pill-border)] p-4 shadow-2xl max-h-[80dvh] overflow-y-auto"
        >
          <div className="flex flex-col gap-1">
            {t.links.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="press-scale w-full rounded-2xl px-4 py-3 text-start text-sm font-semibold text-[var(--pill-text)] hover:bg-[var(--hover-surface)]"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="mt-4 border-t border-[var(--border-light)] pt-4 flex flex-col gap-2">
            <a
              href="https://wa.me/201557796150"
              target="_blank"
              rel="noopener noreferrer"
              className="press-scale inline-flex items-center justify-center gap-2 rounded-full bg-[#DC2626] px-4 py-3 text-sm font-bold text-white"
            >
              <span>{t.whatsappCta}</span>
              <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
