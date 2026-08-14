import type { MetadataRoute } from "next";
import { programmes } from "@/lib/programmes";

const SITE = "https://canvasjodhpur.example";

/** Every indexable route. Priorities follow the design's conversion spine:
 *  homepage and admissions first, content pages behind them. */
export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${SITE}${path}`,
    changeFrequency: "monthly",
    priority,
  });

  return [
    page("/", 1),
    page("/admissions", 0.9),
    page("/programmes", 0.8),
    ...programmes.map((p) => page(`/programmes/${p.slug}`, 0.7)),
    page("/approach", 0.7),
    page("/about", 0.7),
    page("/our-school/principals-welcome", 0.6),
    page("/our-school/our-team", 0.6),
    page("/learning/psed", 0.6),
    page("/activities", 0.6),
    page("/facilities", 0.6),
    page("/life-at-canvas", 0.6),
    page("/life-at-canvas/a-day-at-canvas", 0.6),
    page("/events", 0.5),
    page("/calendar", 0.5),
    page("/parent-stories", 0.5),
    page("/parent-resources", 0.6),
    page("/parent-resources/questions-to-ask-during-a-preschool-visit", 0.6),
    page("/careers", 0.4),
    page("/contact", 0.7),
    page("/safeguarding", 0.6),
  ];
}
