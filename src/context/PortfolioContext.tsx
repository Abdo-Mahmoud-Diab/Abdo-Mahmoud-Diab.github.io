"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { VideoProject } from "@/data/projects";
import type { DesignItem } from "@/data/designs";

export type Lang = "en" | "ar";
export type ThemeMode = "editorial-cinema" | "dark-studio" | "liquid-glass";

interface PortfolioContextValue {
  lang: Lang;
  dir: "ltr" | "rtl";
  theme: ThemeMode;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  setTheme: (next: ThemeMode) => void;
  activeVideo: VideoProject | null;
  openVideo: (project: VideoProject) => void;
  closeVideo: () => void;
  activeDesign: DesignItem | null;
  openDesign: (design: DesignItem) => void;
  closeDesign: () => void;
  cvMissingLang: Lang | null;
  setCvMissingLang: (lang: Lang | null) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function suppressTransitionsBriefly(applyMutation: () => void) {
  const style = document.createElement("style");
  style.append(document.createTextNode("*,*::before,*::after{transition:none !important}"));
  document.head.append(style);

  applyMutation();
  void document.body.offsetHeight;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      style.remove();
      ScrollTrigger.refresh();
    });
  });
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [theme, setThemeState] = useState<ThemeMode>("editorial-cinema");
  const [activeVideo, setActiveVideo] = useState<VideoProject | null>(null);
  const [activeDesign, setActiveDesign] = useState<DesignItem | null>(null);
  const [cvMissingLang, setCvMissingLang] = useState<Lang | null>(null);

  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    const raf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(raf);
  }, [lang, dir]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const setLang = useCallback((next: Lang) => {
    suppressTransitionsBriefly(() => {
      setLangState(next);
    });
  }, []);

  const toggleLang = useCallback(() => {
    suppressTransitionsBriefly(() => {
      setLangState((prev) => (prev === "en" ? "ar" : "en"));
    });
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    suppressTransitionsBriefly(() => {
      document.documentElement.setAttribute("data-theme", next);
      setThemeState(next);
    });
  }, []);

  const openVideo = useCallback((project: VideoProject) => setActiveVideo(project), []);
  const closeVideo = useCallback(() => setActiveVideo(null), []);
  const openDesign = useCallback((design: DesignItem) => setActiveDesign(design), []);
  const closeDesign = useCallback(() => setActiveDesign(null), []);

  return (
    <PortfolioContext.Provider
      value={{
        lang,
        dir,
        theme,
        setLang,
        toggleLang,
        setTheme,
        activeVideo,
        openVideo,
        closeVideo,
        activeDesign,
        openDesign,
        closeDesign,
        cvMissingLang,
        setCvMissingLang,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}
