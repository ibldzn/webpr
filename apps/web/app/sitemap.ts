import type { MetadataRoute } from "next";

import { getAllPaths } from "../lib/cms/client";
import { absoluteUrl } from "../lib/utils/format";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = await getAllPaths();

  return paths.map((path) => ({
    url: absoluteUrl(path),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
    lastModified: new Date(),
  }));
}
