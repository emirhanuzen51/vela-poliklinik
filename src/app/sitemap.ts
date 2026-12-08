import type { MetadataRoute } from "next";
import { depts, site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const b = site.site;
  return [...["", "/iletisim", "/kvkk"].map((p) => ({ url: `${b}${p}` })), ...depts.map((d) => ({ url: `${b}/bolumler/${d.slug}` }))];
}
