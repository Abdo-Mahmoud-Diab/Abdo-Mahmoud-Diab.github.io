import type { Lang } from "@/context/PortfolioContext";
import mediaManifest from "@/data/media-manifest.json";

export type DesignCategory = "thumbnails" | "social" | "ad-visuals";

export interface DesignItem {
  id: string;
  category: DesignCategory;
  src: string;
  aspect: "16:9" | "4:5" | "9:16" | "1:1";
  tools: string[];
  copy: Record<
    Lang,
    {
      badge: string;
      title: string;
      brief: string;
    }
  >;
}

/**
 * Curated metadata for the Photoshop Graphic Design Gallery.
 * Any additional image files dropped into /public/designs/ (including subfolders
 * thumbnails/, social/, ads/) are automatically discovered by scripts/sync-media.mjs
 * and appended into the gallery with zero code edits required.
 */
const curatedDesigns: DesignItem[] = [
  {
    id: "design-sky-doc-thumb",
    category: "thumbnails",
    src: "/designs/thumbnails/sky-documentary-thumb.png",
    aspect: "16:9",
    tools: ["Adobe Photoshop", "YouTube Packaging"],
    copy: {
      en: {
        badge: "YouTube Thumbnail",
        title: "High-CTR Documentary Packaging Study",
        brief:
          "Warm-vs-crimson lighting contrast engineered to pop cleanly on mobile YouTube feeds.",
      },
      ar: {
        badge: "صورة مصغرة ليوتيوب",
        title: "تصميم غلاف حلقة وثائقية عالي النقر",
        brief:
          "تباين إضاءة دافئ مع أحمر سينمائي مصمم للوضوح الفوري على شاشة الموبايل.",
      },
    },
  },
  {
    id: "design-gulf-perfume-ad",
    category: "ad-visuals",
    src: "/designs/ads/gulf-perfume-ad-visual.png",
    aspect: "4:5",
    tools: ["Adobe Photoshop", "Google AI Pro"],
    copy: {
      en: {
        badge: "Commercial Ad Visual",
        title: "Gulf Luxury Fragrance Key Visual",
        brief:
          "Dark basalt staging with volumetric amber rim light crafted for Salla & Zid e-commerce campaigns.",
      },
      ar: {
        badge: "بوستر إعلاني تجاري",
        title: "تصميم إعلان عطر خليجي فاخر",
        brief:
          "تكوين إضاءة درامية على حجر داكن مناسب لحملات متاجر سلة وزد.",
      },
    },
  },
  {
    id: "design-saudi-tech-ad",
    category: "ad-visuals",
    src: "/designs/ads/saudi-tech-product-ad.png",
    aspect: "4:5",
    tools: ["Adobe Photoshop", "AI Agents"],
    copy: {
      en: {
        badge: "Product Ad Visual",
        title: "Audio Hardware Commercial Key Art",
        brief:
          "Clean architectural product isolation with crisp crimson and cyan edge highlights for conversion ads.",
      },
      ar: {
        badge: "تصميم منتج تقني",
        title: "إعلان سماعات بتوجيه بصري معماري",
        brief:
          "عزل احترافي للمنتج مع حواف ضوئية حادة تبرز التفاصيل في الإعلانات الممولة.",
      },
    },
  },
  {
    id: "design-cinematic-reel-cover",
    category: "social",
    src: "/designs/social/cinematic-reel-cover.png",
    aspect: "9:16",
    tools: ["Adobe Photoshop", "Visual Direction"],
    copy: {
      en: {
        badge: "Social Media Design",
        title: "Vertical Anamorphic Reel Cover Key Art",
        brief:
          "9:16 feed-stopping cover built with anamorphic flare aesthetics and clean focal framing.",
      },
      ar: {
        badge: "تصميم سوشيال ميديا",
        title: "غلاف ريل عمودي بطابع عدسة سينمائية",
        brief:
          "تصميم 9:16 يعتمد على إضاءة العدسات السينمائية لجذب الانتباه في صفحة الحساب.",
      },
    },
  },
];

export function getGalleryDesigns(): DesignItem[] {
  const discovered = (mediaManifest.designs ?? []) as {
    id: string;
    filename: string;
    src: string;
    category: DesignCategory;
    title: string;
  }[];

  const curatedBySrc = new Map(curatedDesigns.map((item) => [item.src, item]));
  const result: DesignItem[] = [];

  // Keep curated items whose file is actually present on disk first
  for (const item of curatedDesigns) {
    if (discovered.some((d) => d.src === item.src)) {
      result.push(item);
    }
  }

  // Append any newly dropped images in /public/designs/ automatically
  for (const file of discovered) {
    if (!curatedBySrc.has(file.src)) {
      const catLabelEn =
        file.category === "thumbnails"
          ? "YouTube Thumbnail"
          : file.category === "social"
            ? "Social Media Design"
            : "Commercial Ad Visual";
      const catLabelAr =
        file.category === "thumbnails"
          ? "صورة مصغرة"
          : file.category === "social"
            ? "تصميم سوشيال ميديا"
            : "تصميم إعلاني";

      result.push({
        id: `auto-${file.id}`,
        category: file.category,
        src: file.src,
        aspect: file.category === "thumbnails" ? "16:9" : "4:5",
        tools: ["Adobe Photoshop"],
        copy: {
          en: {
            badge: catLabelEn,
            title: file.title,
            brief: "Photoshop visual exported directly from /public/designs/.",
          },
          ar: {
            badge: catLabelAr,
            title: file.title,
            brief: "تصميم Photoshop مضاف تلقائياً من مجلد /public/designs/.",
          },
        },
      });
    }
  }

  // Fallback to curated visual showcase cards if /public/designs/ is empty
  return result.length > 0 ? result : curatedDesigns;
}
