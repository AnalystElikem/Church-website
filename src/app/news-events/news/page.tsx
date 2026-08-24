import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getNews } from "@/lib/content-source";

export const metadata: Metadata = {
  title: "News",
  description:
    "The latest news and announcements from The Lord's Pentecostal Church International.",
};

export const revalidate = 300;

export default async function NewsPage() {
  const newsItems = await getNews();
  const [featured, ...rest] = newsItems;

  return (
    <>
      {/* Compact header */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-[1200px] px-4 py-10 lg:px-8 lg:py-12">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">
            News &amp; Events
          </p>
          <h1 className="mt-2 text-3xl font-bold uppercase text-foreground md:text-5xl">
            News
          </h1>
          <p className="mt-3 max-w-xl text-text-muted">
            Announcements and stories from across the church.
          </p>
        </div>
      </section>

      {/* Featured story */}
      <section className="bg-muted-surface py-14 lg:py-20">
        <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
          <article className="grid overflow-hidden bg-white shadow-sm lg:grid-cols-[1.3fr_1fr]">
            <div className="relative min-h-[260px] lg:min-h-[380px]">
              <Image
                src={featured.image}
                alt={featured.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="text-xs font-bold uppercase tracking-wide text-primary">
                {featured.category} · {featured.date}
              </p>
              <h2 className="mt-3 font-serif text-2xl font-bold leading-snug text-foreground md:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 leading-relaxed text-text-muted">
                {featured.excerpt}
              </p>
              <Link
                href={`/news-events/news/${encodeURIComponent(String(featured.id))}`}
                className="mt-6 inline-block text-xs font-bold uppercase tracking-wide text-primary hover:underline"
              >
                Read full story →
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* Story grid */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-4 lg:px-8">
          <h2 className="text-xl font-bold uppercase text-foreground md:text-2xl">
            More stories
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((item) => (
              <Link
                key={item.id}
                href={`/news-events/news/${encodeURIComponent(String(item.id))}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-wide text-primary">
                  {item.category} · {item.date}
                </p>
                <h3 className="mt-2 text-lg font-bold leading-snug text-foreground group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe strip */}
      <section className="bg-[#1a1a1a] py-12">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center lg:px-8">
          <div>
            <h2 className="text-xl font-bold uppercase text-white">
              Never miss an update
            </h2>
            <p className="mt-1 text-sm text-white/70">
              Upcoming programmes and gatherings are on the events calendar.
            </p>
          </div>
          <Link href="/news-events/events" className="btn btn-primary">
            View Events
          </Link>
        </div>
      </section>
    </>
  );
}
