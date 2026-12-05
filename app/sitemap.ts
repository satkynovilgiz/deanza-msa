import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/events", "/team", "/join"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "/events" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
