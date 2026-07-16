import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/constants";
import { galleryAlbums } from "@/data/content";

const routes = [
  "",
  "/about/our-story",
  "/about/what-we-believe",
  "/about/leadership",
  "/about/education",
  "/about/healing-station",
  "/churches/find",
  "/churches/pastors",
  "/ministries/men",
  "/ministries/women",
  "/ministries/youth",
  "/ministries/students",
  "/ministries/children",
  "/ministries/missions",
  "/ministries/music",
  "/ministries/deacons",
  "/media/sermons",
  "/media/gallery",
  "/media/livestream",
  "/news-events/news",
  "/news-events/events",
  "/get-involved/plan-your-visit",
  "/get-involved/membership",
  "/get-involved/volunteer",
  "/get-involved/prayer-request",
  "/get-involved/give",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages = routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const galleryPages = galleryAlbums.map((album) => ({
    url: `${SITE_URL}/media/gallery/${album.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...staticPages, ...galleryPages];
}
