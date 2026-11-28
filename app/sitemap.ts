import type { MetadataRoute } from "next";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = "https://jobs-notif.vercel.app";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getProfessionSlugs(): string[] {
  const filePath = path.join(
    process.cwd(),
    "data",
    "job_description_dataset.json",
  );

  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const positions = Array.isArray(parsed)
      ? parsed
      : parsed.positions || parsed.jobs || parsed.data || [];

    if (!Array.isArray(positions)) return [];

    return Array.from(
      new Set(
        positions
          .map((item: { job_title?: unknown }) =>
            typeof item?.job_title === "string"
              ? slugify(item.job_title)
              : "",
          )
          .filter(Boolean),
      ),
    );
  } catch (error) {
    console.error("JobsNotif sitemap: gagal membaca dataset profesi.", error);
    return [];
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/jobs`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/auto-find-jobs`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const professionPages: MetadataRoute.Sitemap = getProfessionSlugs().map(
    (slug) => ({
      url: `${BASE_URL}/jobs/${slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...staticPages, ...professionPages];
}
