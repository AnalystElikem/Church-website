import type { NextConfig } from "next";

// Allow images served by the ERPNext site (uploaded posters, photos, banners).
const erpnextPatterns: { protocol: "https"; hostname: string }[] = [];
try {
  if (process.env.ERPNEXT_URL) {
    erpnextPatterns.push({
      protocol: "https",
      hostname: new URL(process.env.ERPNEXT_URL).hostname,
    });
  }
} catch {
  // ignore a malformed ERPNEXT_URL — the site still builds without it
}

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "plus.unsplash.com" },
      // Frappe Cloud sites (covers tlpci.frappe.cloud)
      { protocol: "https", hostname: "**.frappe.cloud" },
      ...erpnextPatterns,
    ],
  },
};

export default nextConfig;
