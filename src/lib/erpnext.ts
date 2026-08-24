// Server-side ERPNext (Frappe) REST client.
//
// Reads content from ERPNext when it is configured (env vars set) and returns
// null / empty on ANY problem — missing config, network error, bad response —
// so callers can quietly fall back to the in-code defaults. It never throws.
//
// Env vars (set in .env.local locally and in Vercel → Settings → Environment
// Variables). See .env.local.example.
//   ERPNEXT_URL         e.g. https://tlpci.frappe.cloud
//   ERPNEXT_API_KEY     the website user's API key
//   ERPNEXT_API_SECRET  the website user's API secret

const BASE_URL = (process.env.ERPNEXT_URL || "").replace(/\/+$/, "");
const API_KEY = process.env.ERPNEXT_API_KEY || "";
const API_SECRET = process.env.ERPNEXT_API_SECRET || "";

// How often (seconds) cached ERPNext data is refreshed. 5 minutes — edits in
// ERPNext appear on the site within this window, no rebuild needed.
export const ERPNEXT_REVALIDATE = 300;

const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif|svg)(\?.*)?$/i;

export function erpnextConfigured(): boolean {
  return Boolean(BASE_URL && API_KEY && API_SECRET);
}

function authHeaders() {
  return {
    Authorization: `token ${API_KEY}:${API_SECRET}`,
    Accept: "application/json",
  };
}

type ListOptions = {
  fields?: string[];
  filters?: unknown[];
  orderBy?: string;
  limit?: number;
};

/** Fetch a list of records for a DocType. Returns null on any failure. */
export async function erpnextList<T = Record<string, unknown>>(
  doctype: string,
  options: ListOptions = {}
): Promise<T[] | null> {
  if (!erpnextConfigured()) return null;

  const params = new URLSearchParams();
  params.set("fields", JSON.stringify(options.fields ?? ["*"]));
  if (options.filters && options.filters.length) {
    params.set("filters", JSON.stringify(options.filters));
  }
  if (options.orderBy) params.set("order_by", options.orderBy);
  // 0 = no limit (return all matching rows)
  params.set("limit_page_length", String(options.limit ?? 0));

  const url = `${BASE_URL}/api/resource/${encodeURIComponent(
    doctype
  )}?${params.toString()}`;

  try {
    const res = await fetch(url, {
      headers: authHeaders(),
      next: { revalidate: ERPNEXT_REVALIDATE },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T[] };
    return json?.data ?? null;
  } catch {
    return null;
  }
}

/** Fetch a single record by name (also used for Single DocTypes). Null on failure. */
export async function erpnextDoc<T = Record<string, unknown>>(
  doctype: string,
  name: string
): Promise<T | null> {
  if (!erpnextConfigured()) return null;
  const url = `${BASE_URL}/api/resource/${encodeURIComponent(
    doctype
  )}/${encodeURIComponent(name)}`;
  try {
    const res = await fetch(url, {
      headers: authHeaders(),
      next: { revalidate: ERPNEXT_REVALIDATE },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data?: T };
    return json?.data ?? null;
  } catch {
    return null;
  }
}

/** Image attachments on a specific record, oldest first. Returns [] on failure. */
export async function erpnextAttachments(
  doctype: string,
  name: string
): Promise<string[]> {
  const files = await erpnextList<{ file_url?: string }>("File", {
    fields: ["file_url", "creation"],
    filters: [
      ["attached_to_doctype", "=", doctype],
      ["attached_to_name", "=", name],
      ["is_folder", "=", 0],
    ],
    orderBy: "creation asc",
  });
  if (!files) return [];
  return files
    .map((f) => f.file_url || "")
    .filter((u) => IMAGE_EXT.test(u))
    .map((u) => absoluteFileUrl(u))
    .filter((u): u is string => Boolean(u));
}

/** Turn a Frappe file path ("/files/foo.jpg") into an absolute URL. */
export function absoluteFileUrl(path?: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  if (!BASE_URL) return null;
  return `${BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
}

/** Hostname of the ERPNext site, for next.config image allow-listing. */
export function erpnextHostname(): string | null {
  try {
    return BASE_URL ? new URL(BASE_URL).hostname : null;
  } catch {
    return null;
  }
}
