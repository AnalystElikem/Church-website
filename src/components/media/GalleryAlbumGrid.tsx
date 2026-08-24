"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { galleryAlbums as fallbackAlbums } from "@/data/content";
import type { GalleryAlbum } from "@/lib/content-source";

export default function GalleryAlbumGrid({
  albums: albumsProp,
}: {
  albums?: GalleryAlbum[];
}) {
  const source = albumsProp && albumsProp.length ? albumsProp : fallbackAlbums;
  const [active, setActive] = useState("All");

  const filters = useMemo(
    () => ["All", ...Array.from(new Set(source.map((a) => a.category)))],
    [source]
  );

  const albums = useMemo(() => {
    if (active === "All") return source;
    return source.filter((a) => a.category === active);
  }, [active, source]);

  return (
    <>
      <section className="border-y border-border bg-muted-surface">
        <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-4 py-4 lg:px-8">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`shrink-0 px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors ${
                active === f
                  ? "bg-foreground text-white"
                  : "bg-white text-text-muted hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
          <p className="mb-6 text-sm text-text-muted">
            {albums.length} {albums.length === 1 ? "album" : "albums"}
            {active !== "All" ? ` in ${active}` : ""} — click to view photos
          </p>

          {albums.length === 0 ? (
            <p className="py-16 text-center text-text-muted">
              No albums in this category yet.
            </p>
          ) : (
            <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
              {albums.map((item) => (
                <Link
                  key={item.slug}
                  href={`/media/gallery/${item.slug}`}
                  className="group relative mb-4 block break-inside-avoid overflow-hidden"
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      item.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
                        {item.category} · {item.photos?.length ?? 0} photos
                      </p>
                      <p className="mt-1 text-lg font-bold text-white">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
