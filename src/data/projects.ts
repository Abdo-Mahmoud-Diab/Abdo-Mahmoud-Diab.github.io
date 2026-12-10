import type { Lang } from "@/context/PortfolioContext";

export type ProjectCategory =
  | "ai-ads"
  | "youtube-long"
  | "shorts-reels"
  | "educational";

export interface VideoProject {
  id: string;
  category: ProjectCategory;
  aspect: "16:9" | "9:16";
  featuredShowreel?: boolean;
  /**
   * HOW TO LINK YOUR REAL VIDEO:
   * 1) For YouTube: paste ONLY the video ID from youtube.com/watch?v=VIDEO_ID into `youtubeId`
   * 2) For Google Drive: set share access to "Anyone with the link" and paste the FILE_ID into `driveFileId`
   * 3) For local MP4 in /public/videos/: set `mp4Url: "/videos/your-clip.mp4"`
   */
  youtubeId?: string;
  driveFileId?: string;
  mp4Url?: string;
  /** Optional custom thumbnail in /public/assets/ or /public/designs/ */
  thumbnailUrl?: string;
  /**Fallback visual styling key when no custom thumbnail is supplied */
  accentGradient: string;
  tools: string[];
  copy: Record<
    Lang,
    {
      badge: string;
      title: string;
      goal: string;
      execution: string;
    }
  >;
}

export const videoProjects: VideoProject[] = [
  {
    id: "proj-ai-commercial",
    category: "ai-ads",
    aspect: "16:9",
    featuredShowreel: true,
    // Paste your YouTube video ID or Google Drive file ID here:
    // youtubeId: "YOUR_YOUTUBE_VIDEO_ID",
    // driveFileId: "YOUR_GOOGLE_DRIVE_FILE_ID",
    thumbnailUrl: "/designs/ads/gulf-perfume-ad-visual.png",
    accentGradient: "from-[#220a0a] via-[#121216] to-[#0a0a0c]",
    tools: ["Google AI Pro", "AI Agents", "Adobe Premiere Pro", "Adobe Photoshop"],
    copy: {
      en: {
        badge: "AI Product Ad • Salla / Zid",
        title: "Gulf Luxury Fragrance — AI Commercial Direction",
        goal: "Capture high-purchase-intent viewers in Saudi & UAE mobile feeds within the first 2 seconds.",
        execution:
          "Generated bespoke dark-basalt studio product shots using Google AI Pro & AI Agents, cut to sharp percussive pacing in Premiere Pro.",
      },
      ar: {
        badge: "إعلان منتج AI • سلة / زد",
        title: "إعلان عطر فاخر للخليج — توجيه تجاري بالذكاء الاصطناعي",
        goal: "جذب المشتري الخليجي في أول ثانيتين ورفع نية الشراء عبر المنصات الإعلانية.",
        execution:
          "توليد مشاهد استوديو للمنتج عبر Google AI Pro ووكلاء AI مع مونتاج إيقاعي حاد في Premiere Pro.",
      },
    },
  },
  {
    id: "proj-sky-flagship",
    category: "youtube-long",
    aspect: "16:9",
    // Paste your real @sky3dx flagship episode YouTube ID below:
    // youtubeId: "YOUR_SKY_VIDEO_ID",
    thumbnailUrl: "/designs/thumbnails/sky-documentary-thumb.png",
    accentGradient: "from-[#1e0b10] via-[#111218] to-[#09090b]",
    tools: ["Adobe Premiere Pro", "Adobe Photoshop", "YouTube"],
    copy: {
      en: {
        badge: "SKY | سكاي • @sky3dx",
        title: "High-Retention Narrative Documentary Cut",
        goal: "Maximize average view duration across long-form YouTube storytelling without visual fatigue.",
        execution:
          "Tight cold-open hook, layered atmospheric SFX, rhythmic B-roll pacing, and Photoshop packaging tested on @sky3dx.",
      },
      ar: {
        badge: "قناة SKY | سكاي • @sky3dx",
        title: "حلقة يوتيوب سردية عالية الاحتفاظ بالمشاهد",
        goal: "تعظيم متوسط مدة المشاهدة طوال الحلقة دون ملل أو تشتيت بصري.",
        execution:
          "افتتاحية خاطفة، وبناء إيقاع سردي وصوتي مدروس، وتغليف بصري مُختبر عملياً على قناة @sky3dx.",
      },
    },
  },
  {
    id: "proj-retention-reel",
    category: "shorts-reels",
    aspect: "9:16",
    // Paste your real 9:16 Reel/Short YouTube ID or Drive ID below:
    // youtubeId: "YOUR_SHORT_ID",
    thumbnailUrl: "/designs/social/cinematic-reel-cover.png",
    accentGradient: "from-[#270909] via-[#141419] to-[#09090c]",
    tools: ["CapCut", "Adobe Premiere Pro", "Adobe Photoshop"],
    copy: {
      en: {
        badge: "9:16 Vertical Reel",
        title: "3-Second Hook & Audio Rhythm Product Reel",
        goal: "Prevent swipe-away in vertical feeds while communicating core product value cleanly.",
        execution:
          "Dynamic speed-ramped cuts, clean safe-zone Arabic/English captions, and loopable ending crafted in CapCut & Premiere Pro.",
      },
      ar: {
        badge: "ريل عمودي 9:16",
        title: "فيديو قصير بخطاف أول 3 ثوانٍ وإيقاع سريع",
        goal: "منع التجاوز السريع في الريلز وتوصيل قيمة المنتج بوضوح تام.",
        execution:
          "قصات سريعة متزامنة مع الإيقاع، ونصوص واضحة في مناطق الأمان، ونهاية دائرية عبر CapCut و Premiere Pro.",
      },
    },
  },
  {
    id: "proj-tech-ad-vertical",
    category: "ai-ads",
    aspect: "9:16",
    thumbnailUrl: "/designs/ads/saudi-tech-product-ad.png",
    accentGradient: "from-[#092124] via-[#10141d] to-[#09090c]",
    tools: ["Google AI Pro", "AI Agents", "CapCut", "Adobe Photoshop"],
    copy: {
      en: {
        badge: "AI E-Commerce Reel (9:16)",
        title: "Flagship Audio Gear — Vertical AI Launch Spot",
        goal: "Deliver sleek studio product storytelling for mobile-first Snapchat & TikTok ad placements.",
        execution:
          "Combined AI-directed macro lighting sequences with Photoshop compositing and crisp commercial callouts.",
      },
      ar: {
        badge: "إعلان متجر عمودي 9:16",
        title: "إعلان سماعات تقنية — إطلاق عمودي بالذكاء الاصطناعي",
        goal: "تقديم قصة بصرية فاخرة تناسب إعلانات TikTok و Snapchat على شاشة الموبايل.",
        execution:
          "دمج لقطات إضاءة ماكرو موجّهة بالذكاء الاصطناعي مع تركيبات Photoshop وعناصر نداء الشراء.",
      },
    },
  },
  {
    id: "proj-educational-cut",
    category: "educational",
    aspect: "16:9",
    // youtubeId: "YOUR_EDUCATIONAL_VIDEO_ID",
    accentGradient: "from-[#111827] via-[#0f172a] to-[#09090b]",
    tools: ["Adobe Premiere Pro", "Adobe Photoshop", "Google AI Pro"],
    copy: {
      en: {
        badge: "Educational Breakdown",
        title: "Structured Visual Explainer & Clarity Cut",
        goal: "Keep learners engaged through complex topics using clean on-screen anchors and structured pacing.",
        execution:
          "Eliminated dead air, introduced clear Photoshop visual diagrams, and synchronized voice emphasis with clean section cards.",
      },
      ar: {
        badge: "مونتاج تعليمي منظّم",
        title: "شرح بصري متدرج يحافظ على التركيز والاستيعاب",
        goal: "تبسيط الأفكار المعقدة وإبقاء المتعلم متفاعلاً عبر تقسيم بصري واضح وإيقاع مريح.",
        execution:
          "إزالة الفراغات الصوتية، وإضافة بطاقات توضيحية مصممة في Photoshop متزامنة مع نبرات الشرح.",
      },
    },
  },
  {
    id: "proj-youtube-short-story",
    category: "shorts-reels",
    aspect: "9:16",
    accentGradient: "from-[#1b1026] via-[#131318] to-[#0a0a0c]",
    tools: ["CapCut", "Adobe Premiere Pro", "YouTube"],
    copy: {
      en: {
        badge: "YouTube Shorts • @sky3dx",
        title: "Micro-Documentary Story Cut in Under 60 Seconds",
        goal: "Convert long-form storytelling instincts into high-completion YouTube Shorts.",
        execution:
          "Condensed narrative beats into punchy visual transitions and crisp narrative captions.",
      },
      ar: {
        badge: "يوتيوب شورتس • @sky3dx",
        title: "قصة وثائقية مكثفة في أقل من 60 ثانية",
        goal: "تحويل أسلوب السرد الطويل إلى مقطع Shorts سريع يحقق نسبة إكمال عالية.",
        execution:
          "تكثيف نقاط التحول في القصة مع انتقالات بصرية واضحة وتعليقات نصية متناغمة.",
      },
    },
  },
];
