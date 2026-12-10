import type { Lang, ThemeMode } from "@/context/PortfolioContext";

export interface TranslationContent {
  nav: {
    brand: string;
    links: { id: string; label: string }[];
    whatsappCta: string;
    themes: { id: ThemeMode; label: string }[];
    langSwitchLabel: string;
  };
  hero: {
    titlePrefix: string;
    titleAccent: string;
    subtitle: string;
    watchShowreel: string;
    startProject: string;
    stampText: string;
    leftNoteTitle: string;
    leftNoteDesc: string;
    rightNoteTitle: string;
    rightNoteDesc: string;
    bottomMetaLeft: string;
    bottomMetaRight: string;
    orbitCards: {
      badge: string;
      title: string;
      subtitle: string;
      tone: "lime" | "violet" | "amber" | "crimson" | "teal" | "slate";
    }[];
  };
  cinema: {
    watermark: string;
    marqueeItems: string[];
    kicker: string;
    heading: string;
    subheading: string;
    stats: {
      value: number;
      prefix?: string;
      suffix: string;
      display?: string;
      label: string;
      sublabel: string;
      variant: "white" | "red" | "dark" | "outline";
    }[];
    filters: { id: string; label: string }[];
    watchBtn: string;
    goalLabel: string;
    executionLabel: string;
  };
  reels: {
    topLeft: string;
    topRight: string;
    stampText: string;
    subline: string;
    breakdownLabel: string;
    watchReel: string;
    tabs: {
      index: string;
      title: string;
      category: string;
      metricLabel: string;
      metricValue: string;
      summary: string;
      bullets: string[];
      tools: string[];
      projectId: string;
      accent: string;
    }[];
  };
  synergy: {
    kicker: string;
    headlinePrefix: string;
    headlineAccent: string;
    subcopy: string;
    leftNote: string;
    rightNote: string[];
    steps: {
      num: string;
      title: string;
      desc: string;
    }[];
    toolsHeader: string;
    tools: string[];
  };
  gallery: {
    kicker: string;
    heading: string;
    subheading: string;
    filters: { id: string; label: string }[];
    inspectBtn: string;
    toolsLabel: string;
    dropHint: string;
  };
  sky: {
    badge: string;
    title: string;
    handle: string;
    description: string;
    cta: string;
    stats: { value: string; label: string }[];
    advantageTitle: string;
    advantageItems: { title: string; desc: string }[];
  };
  services: {
    kicker: string;
    heading: string;
    subheading: string;
    cards: {
      num: string;
      title: string;
      tag: string;
      desc: string;
      deliverables: string[];
    }[];
    availabilityLabel: string;
    availabilityTags: string[];
  };
  footer: {
    headline: string;
    subline: string;
    whatsappLabel: string;
    emailLabel: string;
    youtubeLabel: string;
    cvEnLabel: string;
    cvArLabel: string;
    locationLabel: string;
    locationValue: string;
    copyright: string;
    cvMissingTitle: string;
    cvMissingBody: string;
    closeLabel: string;
  };
  modals: {
    close: string;
    embedNoticeTitle: string;
    embedNoticeDesc: string;
    openYoutubeChannel: string;
    prev: string;
    next: string;
    zoomIn: string;
    zoomOut: string;
  };
}

export const translations: Record<Lang, TranslationContent> = {
  en: {
    nav: {
      brand: "ABDULWAHAB",
      links: [
        { id: "work", label: "Work" },
        { id: "reels", label: "AI Ads" },
        { id: "synergy", label: "Process" },
        { id: "designs", label: "Designs" },
        { id: "sky", label: "SKY Channel" },
        { id: "contact", label: "Contact" },
      ],
      whatsappCta: "WhatsApp Me",
      themes: [
        { id: "editorial-cinema", label: "Editorial Cinema" },
        { id: "dark-studio", label: "Dark Studio" },
        { id: "liquid-glass", label: "Liquid Glass" },
      ],
      langSwitchLabel: "AR",
    },
    hero: {
      titlePrefix: "Human Craft.",
      titleAccent: "AI Velocity.",
      subtitle:
        "Video Editor & AI Video Advertising Specialist — 3+ years turning raw ideas into high-retention YouTube videos, Shorts, and scroll-stopping AI product commercials for Egypt & Gulf brands.",
      watchShowreel: "Watch Showreel",
      startProject: "Start a Project",
      stampText: "VIDEO EDITOR • AI VIDEO ADS • SKY •",
      leftNoteTitle: "Commercial Direction",
      leftNoteDesc: "Built for Gulf e-commerce stores & high-CTR YouTube retention.",
      rightNoteTitle: "AI + Editorial Sync",
      rightNoteDesc: "Google AI Pro & AI Agents paired with Premiere Pro precision.",
      bottomMetaLeft: "Based in Egypt • Serving KSA, UAE & Remote",
      bottomMetaRight: "Precision pacing.\nCommercial clarity.",
      orbitCards: [
        {
          badge: "SKY PROOF",
          title: "3,000,000+ Views",
          subtitle: "Organic YouTube retention",
          tone: "crimson",
        },
        {
          badge: "CHANNEL",
          title: "17,000+ Subscribers",
          subtitle: "@sky3dx verified growth",
          tone: "violet",
        },
        {
          badge: "COMMERCE",
          title: "AI Product Ads",
          subtitle: "Gulf Salla & Zid focus",
          tone: "amber",
        },
        {
          badge: "WORKFLOW",
          title: "Premiere Pro & CapCut",
          subtitle: "Retention-driven cutting",
          tone: "lime",
        },
        {
          badge: "VOLUME",
          title: "70–100+ Videos",
          subtitle: "Long & short-form shipped",
          tone: "teal",
        },
        {
          badge: "SYSTEMS",
          title: "AI Agents Workflow",
          subtitle: "Google AI Pro pipeline",
          tone: "slate",
        },
      ],
    },
    cinema: {
      watermark: "ABDULWAHAB • 2026",
      marqueeItems: [
        "VIDEO EDITING",
        "AI PRODUCT COMMERCIALS",
        "3M+ YOUTUBE VIEWS",
        "17K+ SUBSCRIBERS",
        "EGYPT & GULF MARKETS",
        "REMOTE & RELOCATION",
      ],
      kicker: "DARK CINEMA STAGE",
      heading: "Selected Cuts & Commercial Reels",
      subheading:
        "Every cut serves watch-time, visual clarity, and commercial conversion—never empty effects.",
      stats: [
        {
          value: 3,
          suffix: "M+",
          display: "3M+",
          label: "Organic Views",
          sublabel: "@sky3dx Channel",
          variant: "white",
        },
        {
          value: 17,
          suffix: "K+",
          display: "17K+",
          label: "Subscribers",
          sublabel: "Built Organically",
          variant: "red",
        },
        {
          value: 100,
          suffix: "+",
          display: "70–100+",
          label: "Videos Shipped",
          sublabel: "Long & 9:16",
          variant: "dark",
        },
        {
          value: 3,
          suffix: " YRS",
          display: "3 YRS",
          label: "Focused Mastery",
          sublabel: "Video + AI + Design",
          variant: "outline",
        },
      ],
      filters: [
        { id: "all", label: "All" },
        { id: "ai-ads", label: "AI Product Ads" },
        { id: "youtube-long", label: "YouTube Long-Form" },
        { id: "shorts-reels", label: "Shorts & Reels (9:16)" },
        { id: "educational", label: "Educational" },
      ],
      watchBtn: "Play Preview",
      goalLabel: "Goal",
      executionLabel: "Execution",
    },
    reels: {
      topLeft: "EDITED & DIRECTED",
      topRight: "BY ABDULWAHAB",
      stampText: "9:16 REELS • AI ADS • HOOKS •",
      subline:
        "Vertical pacing engineered for the first three seconds—combining AI product staging, punchy audio rhythm, and clean Arabic/English visual hierarchy.",
      breakdownLabel: "Editorial Breakdown",
      watchReel: "Open Vertical Preview",
      tabs: [
        {
          index: "01",
          title: "AI Product Commercials",
          category: "Gulf E-Commerce (Salla / Zid)",
          metricLabel: "Format",
          metricValue: "9:16 & 16:9",
          summary:
            "Studio-grade product commercials generated with Google AI Pro & AI Agents, cut in Premiere Pro for instant hook and purchase intent.",
          bullets: [
            "Scroll-stopping opening frame within 0–2 seconds",
            "Photoreal AI scene direction matched to Gulf buyer taste",
            "Sharp SFX layering & crisp Arabic/English typography",
          ],
          tools: ["Google AI Pro", "AI Agents", "Adobe Premiere Pro", "Adobe Photoshop"],
          projectId: "proj-ai-commercial",
          accent: "#DC2626",
        },
        {
          index: "02",
          title: "3-Second Hook Reels",
          category: "Shorts & Reels Retention",
          metricLabel: "Pacing",
          metricValue: "High-Retention",
          summary:
            "Fast rhythm short-form edits structured around pattern interrupts, clear captioning, and clean visual storytelling.",
          bullets: [
            "Tight breath-trimming & kinetic B-roll rhythm",
            "Clean legible captions engineered for silent & sound-on play",
            "Loopable endings that lift repeat watch signals",
          ],
          tools: ["CapCut", "Adobe Premiere Pro", "Adobe Photoshop"],
          projectId: "proj-retention-reel",
          accent: "#0F172A",
        },
        {
          index: "03",
          title: "SKY YouTube Growth",
          category: "Long-Form Channel Mastery",
          metricLabel: "Verified",
          metricValue: "3M+ Views",
          summary:
            "70–100+ produced videos growing @sky3dx organically to 17,000+ subscribers and over 3,000,000 views through narrative pacing.",
          bullets: [
            "Narrative arc structuring from cold open to final payoff",
            "High-CTR thumbnail visual contrast crafted in Photoshop",
            "Audience retention analysis driving continuous iteration",
          ],
          tools: ["Adobe Premiere Pro", "Adobe Photoshop", "YouTube"],
          projectId: "proj-sky-flagship",
          accent: "#DC2626",
        },
        {
          index: "04",
          title: "AI Production Pipeline",
          category: "Speed Meets Business ROI",
          metricLabel: "Workflow",
          metricValue: "End-to-End",
          summary:
            "A repeatable workflow uniting AI asset generation, Adobe Photoshop key visuals, and commercial editing without agency bloat.",
          bullets: [
            "Rapid concept storyboarding & AI scene prototyping",
            "Color consistency & visual cleanup across mixed assets",
            "Deliverables ready for TikTok, Meta Ads, Snap & YouTube",
          ],
          tools: ["Google AI Pro", "AI Agents", "Adobe Photoshop", "CapCut"],
          projectId: "proj-educational-cut",
          accent: "#0D9488",
        },
      ],
    },
    synergy: {
      kicker: "EDIT • GENERATE • CONVERT",
      headlinePrefix: "Turn Your Ideas Into",
      headlineAccent: "Reality.",
      subcopy:
        "Where human editorial instinct meets modern AI speed—built to stop the thumb and elevate commercial conversion.",
      leftNote: "IDEAS THAT\nMAKE AN IMPACT",
      rightNote: ["RETENTION", "AI VELOCITY", "CONVERSION"],
      steps: [
        {
          num: "01",
          title: "Human Concept & Hook",
          desc: "Audience psychology, pacing rhythm, and retention structure before a single frame renders.",
        },
        {
          num: "02",
          title: "AI Generation & Agents",
          desc: "Google AI Pro and specialized AI Agents orchestrating custom product scenes and visual assets.",
        },
        {
          num: "03",
          title: "Commercial Polish",
          desc: "Adobe Premiere Pro, CapCut, crisp SFX timing, and Photoshop finishing for real-world ad delivery.",
        },
      ],
      toolsHeader: "VERIFIED PRODUCTION TOOLKIT",
      tools: [
        "Adobe Premiere Pro",
        "CapCut",
        "Adobe Photoshop",
        "Google AI Pro",
        "AI Agents",
        "YouTube",
      ],
    },
    gallery: {
      kicker: "ADOBE PHOTOSHOP & VISUAL DIRECTION",
      heading: "Graphic Design & Photoshop Gallery",
      subheading:
        "Click any artwork to inspect in fullscreen zoom. Built for click-through rate, commercial clarity, and clean Arabic/English visual balance.",
      filters: [
        { id: "all", label: "All" },
        { id: "thumbnails", label: "Thumbnails" },
        { id: "social", label: "Social Media Designs" },
        { id: "ad-visuals", label: "Ad Visuals" },
      ],
      inspectBtn: "Inspect Fullscreen",
      toolsLabel: "Crafted In",
      dropHint:
        "Drop your PSD exports (.png / .jpg / .webp) into /public/designs/ and they appear here automatically.",
    },
    sky: {
      badge: "VERIFIED ORGANIC PROOF",
      title: "SKY | سكاي — Built From Zero to 3M+ Views",
      handle: "@sky3dx",
      description:
        "Not just theory—every pacing decision is battle-tested on a live Arabic YouTube channel built from scratch through consistent storytelling, thumbnail packaging, and retention discipline.",
      cta: "Visit @sky3dx on YouTube",
      stats: [
        { value: "17,000+", label: "Organic Subscribers" },
        { value: "3,000,000+", label: "Total Channel Views" },
        { value: "70–100+", label: "Videos Produced" },
      ],
      advantageTitle: "Why Brands & Creators Work With Me",
      advantageItems: [
        {
          title: "Bachelor's in Accounting & Business Administration",
          desc: "I evaluate video content through business eyes—understanding ad budgets, ROI, product positioning, and commercial conversion.",
        },
        {
          title: "3 Years Self-Taught Execution",
          desc: "Real hands-on mastery across YouTube packaging, vertical retention edits, AI commercial generation, and Adobe Photoshop design.",
        },
      ],
    },
    services: {
      kicker: "SERVICES & AVAILABILITY",
      heading: "Built for Egypt, Gulf Brands & Remote Teams",
      subheading:
        "Focused, transparent creative deliverables tailored to brands, e-commerce stores, and creators who care about results.",
      cards: [
        {
          num: "01",
          title: "AI Product Video Ads",
          tag: "Gulf E-Commerce — Salla / Zid",
          desc: "High-converting commercial product videos powered by Google AI Pro & AI Agents, shaped with Premiere Pro and Photoshop for Snapchat, TikTok, and Meta Ads.",
          deliverables: [
            "Custom AI product staging & visual scenes",
            "Multiple opening hooks for A/B ad testing",
            "Clean Arabic/English commercial callouts & SFX",
          ],
        },
        {
          num: "02",
          title: "YouTube Long-Form & Educational",
          tag: "Retention & Storytelling",
          desc: "End-to-end pacing, narrative shaping, sound balance, and complementary Photoshop thumbnail direction modeled on 3M+ organic channel experience.",
          deliverables: [
            "Strong cold open & pattern-interrupt structure",
            "Clean visual callouts, b-roll rhythm & audio clarity",
            "High-CTR thumbnail artwork direction",
          ],
        },
        {
          num: "03",
          title: "Shorts, Reels & Social Ads (9:16)",
          tag: "Vertical Performance",
          desc: "Fast, legible vertical edits designed specifically for mobile feeds with instant visual contrast, tight pacing, and brand-consistent typography.",
          deliverables: [
            "9:16 native framing & safe-zone typography",
            "Dynamic rhythmic cuts in Premiere Pro & CapCut",
            "Matching social key-visuals & ad creatives",
          ],
        },
      ],
      availabilityLabel: "Availability",
      availabilityTags: [
        "Remote",
        "Full-Time",
        "Freelance Projects",
        "Open to Gulf Relocation",
      ],
    },
    footer: {
      headline: "Ready to make people stop scrolling?",
      subline:
        "Let's craft your next AI commercial, high-retention YouTube episode, or visual campaign.",
      whatsappLabel: "WhatsApp Direct",
      emailLabel: "Email",
      youtubeLabel: "YouTube Channel",
      cvEnLabel: "Download CV (EN)",
      cvArLabel: "Download CV (AR)",
      locationLabel: "Location",
      locationValue: "Mit Ghamr, Mansoura, Dakahlia, Egypt",
      copyright: "© 2026 Abdulwahab Mahmoud. Crafted with Human Direction & AI Velocity.",
      cvMissingTitle: "CV PDF Ready Slot",
      cvMissingBody:
        "Drop your PDF file into /public/cv/ with the exact filename below and this button will download it directly:",
      closeLabel: "Close",
    },
    modals: {
      close: "Close",
      embedNoticeTitle: "Portfolio Showcase Preview",
      embedNoticeDesc:
        "Paste your YouTube ID, Google Drive File ID, or local MP4 path in src/data/projects.ts to stream this exact project directly inside the player.",
      openYoutubeChannel: "Watch Live Work on @sky3dx",
      prev: "Previous",
      next: "Next",
      zoomIn: "Zoom In",
      zoomOut: "Reset Zoom",
    },
  },
  ar: {
    nav: {
      brand: "عبد الوهاب",
      links: [
        { id: "work", label: "الأعمال" },
        { id: "reels", label: "إعلانات AI" },
        { id: "synergy", label: "المنهجية" },
        { id: "designs", label: "التصاميم" },
        { id: "sky", label: "قناة SKY" },
        { id: "contact", label: "تواصل" },
      ],
      whatsappCta: "تواصل واتساب",
      themes: [
        { id: "editorial-cinema", label: "سينمائي تحريري" },
        { id: "dark-studio", label: "استوديو داكن" },
        { id: "liquid-glass", label: "زجاج سائل" },
      ],
      langSwitchLabel: "EN",
    },
    hero: {
      titlePrefix: "إبداع بشري.",
      titleAccent: "بسرعة الذكاء الاصطناعي.",
      subtitle:
        "مونتير فيديو ومختص إنتاج إعلانات الفيديو بالذكاء الاصطناعي — خبرة 3 سنوات في صناعة محتوى يوتيوب عالي الاحتفاظ وإعلانات منتجات ذكاء اصطناعي لأسواق مصر والخليج.",
      watchShowreel: "شاهد الـ Showreel",
      startProject: "ابدأ مشروعك الآن",
      stampText: "مونتاج • إعلانات الذكاء الاصطناعي • SKY •",
      leftNoteTitle: "توجيه تجاري دقيق",
      leftNoteDesc: "مُصمم لمتاجر الخليج الإلكترونية ورفع نسب الاحتفاظ على يوتيوب.",
      rightNoteTitle: "تناغم بشري وتقني",
      rightNoteDesc: "قوة Google AI Pro ووكلاء الذكاء الاصطناعي مع دقة Premiere Pro.",
      bottomMetaLeft: "مصر • أخدم السعودية والإمارات والعمل عن بُعد",
      bottomMetaRight: "إيقاع محسوب.\nوضوح تجاري.",
      orbitCards: [
        {
          badge: "نتائج حقيقية",
          title: "+3,000,000 مشاهدة",
          subtitle: "احتفاظ عضوي على يوتيوب",
          tone: "crimson",
        },
        {
          badge: "القناة",
          title: "+17,000 مشترك",
          subtitle: "نمو حقيقي لقناة @sky3dx",
          tone: "violet",
        },
        {
          badge: "تجارة إلكترونية",
          title: "إعلانات منتجات AI",
          subtitle: "مخصصة لمتاجر سلة وزد",
          tone: "amber",
        },
        {
          badge: "الأدوات",
          title: "Premiere Pro & CapCut",
          subtitle: "مونتاج يركز على الاحتفاظ",
          tone: "lime",
        },
        {
          badge: "الإنتاجية",
          title: "70–100+ فيديو",
          subtitle: "محتوى طويل وعمودي 9:16",
          tone: "teal",
        },
        {
          badge: "الأتمتة الذكية",
          title: "منظومة AI Agents",
          subtitle: "عبر Google AI Pro",
          tone: "slate",
        },
      ],
    },
    cinema: {
      watermark: "عبد الوهاب • 2026",
      marqueeItems: [
        "مونتاج الفيديو",
        "إعلانات منتجات AI",
        "+3 مليون مشاهدة",
        "+17 ألف مشترك",
        "مصر وأسواق الخليج",
        "عمل عن بُعد أو انتقال",
      ],
      kicker: "المسرح السينمائي الداكن",
      heading: "مختارات المونتاج والإعلانات",
      subheading:
        "كل قطعة مونتاجية تُبنى لخدمة وقت المشاهدة، والوضوح البصري، والتحويل التجاري الفعلي.",
      stats: [
        {
          value: 3,
          suffix: "M+",
          display: "+3M",
          label: "مشاهدة عضوية",
          sublabel: "قناة @sky3dx",
          variant: "white",
        },
        {
          value: 17,
          suffix: "K+",
          display: "+17K",
          label: "مشترك حقيقي",
          sublabel: "نمو طبيعي مستمر",
          variant: "red",
        },
        {
          value: 100,
          suffix: "+",
          display: "70–100+",
          label: "فيديو منشور",
          sublabel: "طويل وعمودي",
          variant: "dark",
        },
        {
          value: 3,
          suffix: " سنوات",
          display: "3 سنوات",
          label: "خبرة تطبيقية",
          sublabel: "فيديو + AI + تصميم",
          variant: "outline",
        },
      ],
      filters: [
        { id: "all", label: "الكل" },
        { id: "ai-ads", label: "إعلانات منتجات AI" },
        { id: "youtube-long", label: "فيديوهات يوتيوب طويلة" },
        { id: "shorts-reels", label: "ريلز وشورتس (9:16)" },
        { id: "educational", label: "محتوى تعليمي" },
      ],
      watchBtn: "تشغيل المعاينة",
      goalLabel: "الهدف",
      executionLabel: "التنفيذ",
    },
    reels: {
      topLeft: "مونتاج وإخراج",
      topRight: "عبد الوهاب محمود",
      stampText: "فيديو 9:16 • إعلانات AI • خطاف بصري •",
      subline:
        "إيقاع عمودي مُهندس للثواني الثلاث الأولى — يجمع بين مشاهد المنتجات المولّدة بالذكاء الاصطناعي والإيقاع الصوتي الحاد والوضوح البصري.",
      breakdownLabel: "تفاصيل التنفيذ",
      watchReel: "معاينة الريل العمودي",
      tabs: [
        {
          index: "01",
          title: "إعلانات منتجات بالذكاء الاصطناعي",
          category: "التجارة الإلكترونية الخليجية (سلة / زد)",
          metricLabel: "المقاسات",
          metricValue: "9:16 & 16:9",
          summary:
            "إعلانات تجارية بمستوى استوديو عبر Google AI Pro ووكلاء الذكاء الاصطناعي، مع مونتاج دقيق في Premiere Pro لرفع نية الشراء.",
          bullets: [
            "خطاف بصري قوي خلال أول ثانيتين يوقف التمرير",
            "توجيه مشاهد AI واقعية تناسب ذوق المستهلك في الخليج",
            "هندسة مؤثرات صوتية وتايبوجرافي عربي وإنجليزي واضح",
          ],
          tools: ["Google AI Pro", "AI Agents", "Adobe Premiere Pro", "Adobe Photoshop"],
          projectId: "proj-ai-commercial",
          accent: "#DC2626",
        },
        {
          index: "02",
          title: "فيديوهات خطاف أول 3 ثوانٍ",
          category: "الاحتفاظ في Reels & Shorts",
          metricLabel: "الأسلوب",
          metricValue: "احتفاظ مرتفع",
          summary:
            "مونتاج عمودي سريع الإيقاع يعتمد على كسر النمط البصري، والنصوص المقروءة بوضوح، والسرد البصري المركّز.",
          bullets: [
            "قص الوقفات بدقة مع تناغم اللقطات الداعمة",
            "ترجمة ونصوص شاشة مصممة للمشاهدة بالصوت أو بدونه",
            "نهايات سلسة تعزز إعادة المشاهدة والتفاعل",
          ],
          tools: ["CapCut", "Adobe Premiere Pro", "Adobe Photoshop"],
          projectId: "proj-retention-reel",
          accent: "#0F172A",
        },
        {
          index: "03",
          title: "نمو قناة يوتيوب SKY",
          category: "إدارة وتطوير المحتوى الطويل",
          metricLabel: "موثّق",
          metricValue: "+3M مشاهدة",
          summary:
            "إنتاج 70–100+ فيديو بنى قناة @sky3dx عضوياً إلى أكثر من 17,000 مشترك و 3,000,000 مشاهدة بفضل هندسة السرد والإيقاع.",
          bullets: [
            "بناء قوس قصصي متماسك من الافتتاحية حتى النهاية",
            "تصميم صور مصغرة عالية النقر في Adobe Photoshop",
            "تحليل مؤشرات الاحتفاظ بالجمهور لتطوير كل حلقة",
          ],
          tools: ["Adobe Premiere Pro", "Adobe Photoshop", "YouTube"],
          projectId: "proj-sky-flagship",
          accent: "#DC2626",
        },
        {
          index: "04",
          title: "منظومة الإنتاج الذكي",
          category: "سرعة التنفيذ وعائد الاستثمار",
          metricLabel: "العملية",
          metricValue: "من الفكرة للنشر",
          summary:
            "مسار عمل متكامل يدمج توليد المشاهد بالذكاء الاصطناعي مع تصاميم Photoshop والمونتاج التجاري بسرعة وكفاءة عالية.",
          bullets: [
            "بناء تصور سريع وتجربة زوايا بصرية عبر AI",
            "توحيد الألوان واللمسة النهائية بين المشاهد المختلفة",
            "تسليم جاهز لمنصات TikTok و Meta و Snapchat و YouTube",
          ],
          tools: ["Google AI Pro", "AI Agents", "Adobe Photoshop", "CapCut"],
          projectId: "proj-educational-cut",
          accent: "#0D9488",
        },
      ],
    },
    synergy: {
      kicker: "مونتاج • توليد • تحويل",
      headlinePrefix: "نحوّل أفكارك إلى",
      headlineAccent: "واقع بصري.",
      subcopy:
        "التقاء الرؤية الإبداعية البشرية مع سرعة الذكاء الاصطناعي — لإنتاج محتوى يوقف التمرير ويحقق مبيعات.",
      leftNote: "أفكار تصنع\nتأثيراً حقيقياً",
      rightNote: ["احتفاظ بالمشاهد", "سرعة AI", "تحويل تجاري"],
      steps: [
        {
          num: "01",
          title: "الفكرة والخطاف البشري",
          desc: "فهم نفسية المشاهد وإيقاع القصة وهيكل الاحتفاظ قبل بدء التنفيذ.",
        },
        {
          num: "02",
          title: "التوليد والوكلاء الأذكياء",
          desc: "توظيف Google AI Pro ووكلاء AI Agents لبناء مشاهد منتجات ولقطات مخصصة.",
        },
        {
          num: "03",
          title: "الصقل التجاري النهائي",
          desc: "المونتاج في Premiere Pro و CapCut وضبط الصوتيات والإنهاء البصري عبر Photoshop.",
        },
      ],
      toolsHeader: "الأدوات الفعلية المعتمدة في الإنتاج",
      tools: [
        "Adobe Premiere Pro",
        "CapCut",
        "Adobe Photoshop",
        "Google AI Pro",
        "AI Agents",
        "YouTube",
      ],
    },
    gallery: {
      kicker: "تصميم الجرافيك و ADOBE PHOTOSHOP",
      heading: "معرض التصاميم والصور الإعلانية",
      subheading:
        "اضغط على أي تصميم لمعاينته بوضع التكبير الكامل. أعمال مصممة لرفع نسبة النقر ووضوح الرسالة الإعلانية.",
      filters: [
        { id: "all", label: "الكل" },
        { id: "thumbnails", label: "صور مصغرة" },
        { id: "social", label: "تصاميم سوشيال ميديا" },
        { id: "ad-visuals", label: "بوسترات وإعلانات" },
      ],
      inspectBtn: "تكبير ومعاينة",
      toolsLabel: "التنفيذ",
      dropHint:
        "أضف ملفات تصاميمك (.png / .jpg / .webp) داخل مجلد /public/designs/ لتظهر هنا تلقائياً.",
    },
    sky: {
      badge: "إثبات عملي موثّق",
      title: "قناة SKY | سكاي — من الصفر إلى +3 مليون مشاهدة",
      handle: "@sky3dx",
      description:
        "خبرة ليست نظرية — كل قرار إبداعي تم اختباره عملياً على قناة عربية حقيقية بُنيت من الصفر عبر السرد الجذاب، وتصميم الصور المصغرة، ومتابعة أرقام الاحتفاظ.",
      cta: "زيارة قناة @sky3dx على يوتيوب",
      stats: [
        { value: "+17,000", label: "مشترك عضوي" },
        { value: "+3,000,000", label: "إجمالي المشاهدات" },
        { value: "70–100+", label: "فيديو تم إنتاجه" },
      ],
      advantageTitle: "الميزة المزدوجة للعملاء والعلامات التجارية",
      advantageItems: [
        {
          title: "بكالوريوس المحاسبة وإدارة الأعمال",
          desc: "نظرة تجارية تفهم ميزانيات الإعلان، وعائد الاستثمار (ROI)، وكيف يخدم الفيديو أهداف البيع والتحويل.",
        },
        {
          title: "3 سنوات من التعلم والتطبيق الذاتي",
          desc: "إتقان عملي لتغليف فيديوهات يوتيوب، ومونتاج الريلز، وإنتاج إعلانات AI، وتصميمات Adobe Photoshop.",
        },
      ],
    },
    services: {
      kicker: "الخدمات والتوافر",
      heading: "خدمات موجّهة لمصر، الخليج، والفرق عن بُعد",
      subheading:
        "باقات تنفيذ مرنة تركز على الجودة والنتائج التسويقية دون تعقيد أو وعود مبالغ فيها.",
      cards: [
        {
          num: "01",
          title: "إعلانات فيديو المنتجات بالذكاء الاصطناعي",
          tag: "متاجر الخليج — سلة / زد",
          desc: "فيديوهات إعلانية تجارية عبر Google AI Pro ووكلاء الذكاء الاصطناعي ومونتاج Premiere Pro المصممة لمنصات Snapchat و TikTok و Meta.",
          deliverables: [
            "توليد مشاهد احترافية مخصصة للمنتج",
            "نسخ خطافات افتتاحية متعددة لاختبار الأداء",
            "نصوص تسويقية واضحة وهندسة صوتية قوية",
          ],
        },
        {
          num: "02",
          title: "مونتاج يوتيوب الطويل والتعليمي",
          tag: "الاحتفاظ وبناء القصة",
          desc: "بناء الإيقاع السردي، وضبط الصوت، وتنفيذ الصور المصغرة في Photoshop استناداً إلى تجربة قناة حققت أكثر من 3 ملايين مشاهدة.",
          deliverables: [
            "افتتاحية قوية وتنويع بصري يحافظ على الانتباه",
            "تنظيم المعلومات التعليمية واللقطات الداعمة",
            "تصميم صور مصغرة جاذبة للنقر",
          ],
        },
        {
          num: "03",
          title: "مقاطع Reels و Shorts وإعلانات 9:16",
          tag: "الأداء العمودي السريع",
          desc: "مونتاج عمودي سريع الإيقاع متوافق مع شاشات الموبايل بتباين بصري مريح ونصوص واضحة متزنة.",
          deliverables: [
            "كادر 9:16 مدروس ومناطق أمان للنصوص",
            "قصات إيقاعية احترافية عبر Premiere Pro و CapCut",
            "تصاميم بصرية مرافقة للحملة عبر Photoshop",
          ],
        },
      ],
      availabilityLabel: "التوافر والعمل",
      availabilityTags: [
        "عمل عن بُعد (Remote)",
        "دوام كامل (Full-Time)",
        "مشاريع حرة (Freelance)",
        "جاهز للانتقال للخليج",
      ],
    },
    footer: {
      headline: "جاهز تخلي جمهورك يقف عند فيديوهاتك؟",
      subline:
        "دعنا نصنع إعلانك القادم بالذكاء الاصطناعي أو نرفع جودة قناتك وحملتك البصرية.",
      whatsappLabel: "تواصل واتساب مباشر",
      emailLabel: "البريد الإلكتروني",
      youtubeLabel: "قناة يوتيوب",
      cvEnLabel: "تحميل السيرة الذاتية (EN)",
      cvArLabel: "تحميل السيرة الذاتية (AR)",
      locationLabel: "الموقع",
      locationValue: "ميت غمر، المنصورة، الدقهلية، مصر",
      copyright: "© 2026 عبد الوهاب محمود. صُمم برؤية إبداعية وسرعة الذكاء الاصطناعي.",
      cvMissingTitle: "مسار ملف السيرة الذاتية PDF",
      cvMissingBody:
        "ضع ملف الـ PDF داخل مجلد /public/cv/ بالاسم الموضح أدناه ليبدأ التحميل مباشرة عند الضغط:",
      closeLabel: "إغلاق",
    },
    modals: {
      close: "إغلاق",
      embedNoticeTitle: "معاينة نموذج المعرض",
      embedNoticeDesc:
        "أضف معرف يوتيوب (youtubeId) أو ملف Google Drive أو مسار MP4 داخل ملف src/data/projects.ts لتشغيل الفيديو مباشرة هنا.",
      openYoutubeChannel: "شاهد الأعمال المنشورة على @sky3dx",
      prev: "السابق",
      next: "التالي",
      zoomIn: "تكبير",
      zoomOut: "إعادة الضبط",
    },
  },
};
