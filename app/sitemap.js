import { industryGuides } from "@/lib/industry-guides";

export const dynamic = "force-static";
const SITE_URL = "https://vezelai.online";
const staticRoutes = ["","/about","/services","/chatgpt-ads","/business-hub","/insights","/blog","/industries","/portfolio","/case-studies","/contact"];
export default function sitemap() {
  const staticEntries = staticRoutes.map((route) => ({ url: SITE_URL + route, changeFrequency: "weekly", priority: route === "" ? 1 : route === "/industries" ? 0.9 : 0.7 }));
  const industryEntries = industryGuides.map((guide) => ({ url: SITE_URL + "/industries/" + guide.slug, changeFrequency: "monthly", priority: 0.65 }));
  return [...staticEntries, ...industryEntries];
}
