import type { MetadataRoute } from "next";

const BASE_URL = "https://jobs-notif.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      disallow: [
        "/api/",
        "/manager/",
        "/detail/",
        "/login",
        "/register",
        "/business-profile",
        "/create-job",
      ],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}
