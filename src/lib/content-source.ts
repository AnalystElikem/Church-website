// Content loaders: read from ERPNext when available, otherwise return the
// in-code defaults. Every image slot falls back to what's already in the code,
// so nothing ever goes blank (see the governing principle in ERPNEXT-SETUP-PLAN).
//
// These run only on the server (they call the ERPNext client). Client
// components receive the results as props from a server component/page.

import {
  events as fallbackEvents,
  newsItems as fallbackNews,
  sermons as fallbackSermons,
  galleryAlbums as fallbackAlbums,
  generalOverseer as fallbackGO,
  executiveCouncil as fallbackCouncil,
  pastOverseers as fallbackPast,
} from "@/data/content";
import {
  erpnextList,
  erpnextDoc,
  erpnextAttachments,
  absoluteFileUrl,
} from "@/lib/erpnext";

// ---------------------------------------------------------------- date helpers
const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function parseDate(d?: string | null): Date | null {
  if (!d) return null;
  // ERPNext dates are "YYYY-MM-DD"; append time to force UTC parsing.
  const dt = new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00Z` : d);
  return isNaN(dt.getTime()) ? null : dt;
}
function fmtShort(d?: string | null): string {
  const dt = parseDate(d); // "Jul 11"
  return dt ? `${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}` : "";
}
function fmtLong(d?: string | null): string {
  const dt = parseDate(d); // "Jul 8, 2026"
  return dt
    ? `${MONTHS[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`
    : "";
}

// Safe default images (already allow-listed hosts) used only if an ERPNext
// record is missing its image.
const DEFAULT_NEWS_IMAGE =
  "https://images.unsplash.com/photo-1524230572899-a752b3835840?w=1200&q=80";
const DEFAULT_SERMON_IMAGE =
  "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1200&q=80";

// --------------------------------------------------------------------- Events
export type EventItem = {
  id: number | string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  description: string;
  poster?: string | null;
};

// Read the event's start date regardless of how the field was named in ERPNext.
function eventDateOf(r: Record<string, string>): string {
  return (
    r.event_date ??
    r.event_start_date ??
    r.start_date ??
    r.date ??
    ""
  );
}

// A blank (or "church-wide") Ministry means the event belongs on the main
// homepage / Events page. Any other value routes it to that ministry's page.
const CHURCH_WIDE = new Set(["", "General", "Main", "Church-wide", "All"]);
function eventMinistryOf(r: Record<string, string>): string {
  return (r.ministry ?? "").trim();
}

function sortByEventDate(rows: Record<string, string>[]) {
  rows.sort(
    (a, b) =>
      (parseDate(eventDateOf(a))?.getTime() ?? 0) -
      (parseDate(eventDateOf(b))?.getTime() ?? 0)
  );
}

function mapEvent(r: Record<string, string>, i: number): EventItem {
  return {
    id: r.name ?? i,
    title: r.title ?? "",
    date: fmtShort(eventDateOf(r)),
    time: r.time ?? "",
    location: r.location ?? "",
    category: r.category ?? "",
    description: r.description ?? "",
    poster: absoluteFileUrl(r.poster),
  };
}

/** Church-wide events (blank/General Ministry) for the homepage + Events page. */
export async function getEvents(): Promise<EventItem[]> {
  const rows = await erpnextList<Record<string, string>>("Web Event", {
    fields: ["*"],
    filters: [["is_published", "=", 1]],
  });
  // Not connected or DocType empty → show the built-in samples.
  if (!rows || rows.length === 0) return fallbackEvents;
  // Otherwise show only the church-wide ones (may be empty — the homepage then
  // shows placeholder slots rather than reverting to samples).
  const churchWide = rows.filter((r) => CHURCH_WIDE.has(eventMinistryOf(r)));
  sortByEventDate(churchWide);
  return churchWide.map(mapEvent);
}

/** The next published event tagged to a given ministry (or null). */
export async function getMinistryEvent(
  ministry: string
): Promise<EventItem | null> {
  const rows = await erpnextList<Record<string, string>>("Web Event", {
    fields: ["*"],
    filters: [
      ["is_published", "=", 1],
      ["ministry", "=", ministry],
    ],
  });
  if (!rows || rows.length === 0) return null;
  sortByEventDate(rows);
  return mapEvent(rows[0], 0);
}

// ----------------------------------------------------------------------- News
export type NewsItem = {
  id: number | string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  image: string;
  body?: string;
};

function newsDateOf(r: Record<string, string>): string {
  return r.date ?? r.publish_date ?? r.published_on ?? "";
}

export async function getNews(): Promise<NewsItem[]> {
  const rows = await erpnextList<Record<string, string>>("Web News", {
    fields: ["*"],
    filters: [["is_published", "=", 1]],
  });
  if (!rows || rows.length === 0) return fallbackNews;
  rows.sort(
    (a, b) =>
      (parseDate(newsDateOf(b))?.getTime() ?? 0) -
      (parseDate(newsDateOf(a))?.getTime() ?? 0)
  );
  return rows.map((r, i) => ({
    id: r.name ?? i,
    title: r.title ?? "",
    date: fmtLong(newsDateOf(r)),
    category: r.category ?? "",
    excerpt: r.excerpt ?? "",
    image: absoluteFileUrl(r.image ?? r.cover_image) ?? DEFAULT_NEWS_IMAGE,
    body: r.body ?? "",
  }));
}

/** A single news item by its id/name (from getNews, so same fallback applies). */
export async function getNewsItem(id: string): Promise<NewsItem | null> {
  const all = await getNews();
  return all.find((n) => String(n.id) === id) ?? null;
}

// -------------------------------------------------------------------- Sermons
export type SermonItem = {
  id: number | string;
  title: string;
  date: string;
  category: string;
  speaker: string;
  scripture: string;
  duration: string;
  image: string;
  videoUrl?: string;
  audioUrl?: string;
};

export async function getSermons(): Promise<SermonItem[]> {
  const rows = await erpnextList<Record<string, string>>("Sermon", {
    fields: ["*"],
    filters: [["is_published", "=", 1]],
  });
  if (!rows || rows.length === 0) return fallbackSermons;
  rows.sort(
    (a, b) =>
      (parseDate(newsDateOf(b))?.getTime() ?? 0) -
      (parseDate(newsDateOf(a))?.getTime() ?? 0)
  );
  return rows.map((r, i) => ({
    id: r.name ?? i,
    title: r.title ?? "",
    date: fmtLong(newsDateOf(r)),
    category: r.category ?? "",
    speaker: r.speaker ?? "",
    scripture: r.scripture ?? "", // dropped from ERPNext, kept optional
    duration: r.duration ?? "",
    image:
      absoluteFileUrl(r.thumbnail ?? r.image ?? r.cover_image) ??
      DEFAULT_SERMON_IMAGE,
    videoUrl: r.video_url ?? "",
    audioUrl: r.audio_url ?? "",
  }));
}

// ---------------------------------------------------------------- Hero slides
export type HeroSlide = { title: string; text: string; image: string };

/** Returns null when ERPNext has no slides — the slider keeps its built-in ones. */
export async function getHeroSlides(): Promise<HeroSlide[] | null> {
  const rows = await erpnextList<Record<string, string>>("Hero Slide", {
    fields: ["title", "text", "image", "display_order"],
    filters: [["is_published", "=", 1]],
    orderBy: "display_order asc",
  });
  if (!rows || rows.length === 0) return null;
  const slides = rows
    .map((r) => ({
      title: r.title ?? "",
      text: r.text ?? "",
      image: absoluteFileUrl(r.image) ?? "",
    }))
    .filter((s) => s.image);
  return slides.length ? slides : null;
}

// -------------------------------------------------------------- Home settings
export type HomeSettings = {
  testimoniesBackground: string | null;
  advertisementBanner: string | null;
};

export async function getHomeSettings(): Promise<HomeSettings> {
  const doc = await erpnextDoc<Record<string, string>>(
    "Home Settings",
    "Home Settings"
  );
  return {
    testimoniesBackground: absoluteFileUrl(doc?.testimonies_background),
    advertisementBanner: absoluteFileUrl(doc?.advertisement_banner),
  };
}

// ------------------------------------------------------------- Ministry hero
export async function getMinistryHero(ministry: string): Promise<string | null> {
  const rows = await erpnextList<Record<string, string>>("Ministry Page", {
    fields: ["ministry", "hero_image"],
    filters: [["ministry", "=", ministry]],
    limit: 1,
  });
  return absoluteFileUrl(rows?.[0]?.hero_image);
}

// ---------------------------------------------------------- Ministry leaders
export type MinistryLeader = { name: string; role: string; image: string };

/** Leaders for a ministry (null when none in ERPNext → page keeps its code list). */
export async function getMinistryLeaders(
  ministry: string
): Promise<MinistryLeader[] | null> {
  const rows = await erpnextList<Record<string, string>>("Ministry Leader", {
    fields: ["full_name", "role", "photo", "display_order"],
    filters: [
      ["is_published", "=", 1],
      ["ministry", "=", ministry],
    ],
    orderBy: "display_order asc",
  });
  if (!rows || rows.length === 0) return null;
  return rows.map((r) => ({
    name: r.full_name ?? "",
    role: r.role ?? "",
    image: absoluteFileUrl(r.photo) ?? "",
  }));
}

// --------------------------------------------------------------- Page banner
export async function getPageBanner(page: string): Promise<string | null> {
  const rows = await erpnextList<Record<string, string>>("Page Banner", {
    fields: ["page", "banner_image"],
    filters: [["page", "=", page]],
    limit: 1,
  });
  return absoluteFileUrl(rows?.[0]?.banner_image);
}

// -------------------------------------------------------------------- Gallery
export type GalleryAlbum = {
  slug: string;
  title: string;
  category: string;
  date: string;
  description: string;
  image: string;
  ministry?: string;
  tall?: boolean;
  photos?: string[];
};

async function mapAlbums(
  rows: Record<string, string>[]
): Promise<GalleryAlbum[]> {
  return Promise.all(
    rows.map(async (r) => {
      const photos = await erpnextAttachments("Gallery Album", r.name);
      const cover =
        absoluteFileUrl(r.cover_image) ?? photos[0] ?? DEFAULT_NEWS_IMAGE;
      return {
        slug: r.slug || r.name,
        title: r.title ?? "",
        category: r.category ?? "",
        date: r.date ?? "",
        description: r.description ?? "",
        image: cover,
        ministry: r.ministry ?? "General",
        photos: photos.length ? photos : [cover],
      };
    })
  );
}

/** Albums for the main gallery (ministry = General or blank). */
export async function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  const rows = await erpnextList<Record<string, string>>("Gallery Album", {
    fields: [
      "name", "slug", "title", "category",
      "date", "description", "cover_image", "ministry",
    ],
    filters: [["is_published", "=", 1]],
    orderBy: "date desc",
  });
  if (!rows || rows.length === 0) return fallbackAlbums as GalleryAlbum[];
  const general = rows.filter(
    (r) => !r.ministry || r.ministry === "General"
  );
  return mapAlbums(general.length ? general : rows);
}

/** A single album by slug (from ERPNext, else the in-code album). */
export async function getGalleryAlbum(
  slug: string
): Promise<GalleryAlbum | null> {
  const rows = await erpnextList<Record<string, string>>("Gallery Album", {
    fields: [
      "name", "slug", "title", "category",
      "date", "description", "cover_image", "ministry",
    ],
    filters: [
      ["is_published", "=", 1],
      ["slug", "=", slug],
    ],
    limit: 1,
  });
  if (rows && rows.length) return (await mapAlbums(rows))[0];
  const fb = (fallbackAlbums as GalleryAlbum[]).find((a) => a.slug === slug);
  return fb ?? null;
}

/** Album photos for a ministry page's gallery grid (ministry = <name>). */
export async function getMinistryGallery(ministry: string): Promise<string[]> {
  const rows = await erpnextList<Record<string, string>>("Gallery Album", {
    fields: ["name", "cover_image"],
    filters: [
      ["is_published", "=", 1],
      ["ministry", "=", ministry],
    ],
    orderBy: "date desc",
  });
  if (!rows || rows.length === 0) return [];
  const groups = await Promise.all(
    rows.map((r) => erpnextAttachments("Gallery Album", r.name))
  );
  return groups.flat();
}

// ----------------------------------------------------------- Exec. Committee
export type LeaderGO = {
  name: string;
  role: string;
  image: string;
  spouse?: string;
  book?: string;
  bio: string[];
};
export type CouncilMember = { name: string; role: string; image: string };
export type PastOverseer = {
  name: string;
  note: string;
  tenure: string;
  image: string;
};
export type Leadership = {
  generalOverseer: LeaderGO;
  council: CouncilMember[];
  pastOverseers: PastOverseer[];
};

// Turn ERPNext Text Editor HTML into an array of plain paragraphs.
function htmlToParagraphs(html?: string | null): string[] {
  if (!html) return [];
  return html
    .split(/<\/p>|<br\s*\/?>(?:\s*<br\s*\/?>)?/i)
    .map((chunk) => chunk.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim())
    .filter(Boolean);
}

/**
 * Leadership for the Leadership page. Uses ERPNext records where present and
 * falls back to the in-code people/photos otherwise. Council and Past Overseer
 * images are the main thing this unlocks (their photos start empty in code).
 */
export async function getLeadership(): Promise<Leadership> {
  const rows = await erpnextList<Record<string, string>>(
    "Executive Committee",
    {
      fields: [
        "full_name", "role", "category", "image",
        "tenure", "note", "bio", "display_order",
      ],
      filters: [["is_published", "=", 1]],
      orderBy: "display_order asc",
    }
  );

  const fallback: Leadership = {
    generalOverseer: fallbackGO as LeaderGO,
    council: fallbackCouncil as CouncilMember[],
    pastOverseers: fallbackPast as PastOverseer[],
  };
  if (!rows || rows.length === 0) return fallback;

  const goRow = rows.find((r) => r.category === "General Overseer");
  const councilRows = rows.filter((r) => r.category === "Executive Council");
  const pastRows = rows.filter((r) => r.category === "Past Overseer");

  const generalOverseer: LeaderGO = goRow
    ? {
        // Keep the rich in-code GO copy; override name/image/bio if ERPNext has them.
        ...(fallbackGO as LeaderGO),
        name: goRow.full_name || fallbackGO.name,
        role: goRow.role || fallbackGO.role,
        image: absoluteFileUrl(goRow.image) ?? fallbackGO.image,
        bio: htmlToParagraphs(goRow.bio).length
          ? htmlToParagraphs(goRow.bio)
          : (fallbackGO.bio as string[]),
      }
    : (fallbackGO as LeaderGO);

  const council: CouncilMember[] = councilRows.length
    ? councilRows.map((r) => ({
        name: r.full_name ?? "",
        role: r.role ?? "",
        image: absoluteFileUrl(r.image) ?? "",
      }))
    : (fallbackCouncil as CouncilMember[]);

  const pastOverseers: PastOverseer[] = pastRows.length
    ? pastRows.map((r) => ({
        name: r.full_name ?? "",
        note: r.note ?? "",
        tenure: r.tenure ?? "",
        image: absoluteFileUrl(r.image) ?? "",
      }))
    : (fallbackPast as PastOverseer[]);

  return { generalOverseer, council, pastOverseers };
}
