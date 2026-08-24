import Image from "next/image";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { newsItems as fallbackNews } from "@/data/content";
import type { NewsItem } from "@/lib/content-source";

export default function BottomColumns({ news }: { news?: NewsItem[] }) {
  const latest = (news && news.length ? news : fallbackNews).slice(0, 4);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <SectionHeading title="Latest News">
          <Link
            href="/news-events/news"
            className="btn btn-outline hidden shrink-0 sm:inline-block"
          >
            All News
          </Link>
        </SectionHeading>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {latest.map((item) => (
            <Link
              key={item.id}
              href={`/news-events/news/${encodeURIComponent(String(item.id))}`}
              className="card-shadow group overflow-hidden transition-shadow hover:shadow-md"
            >
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <span className="date-badge absolute left-3 top-3">
                  {item.date}
                </span>
              </div>
              <div className="p-4">
                <p className="text-[11px] font-bold uppercase tracking-wide text-primary">
                  {item.category}
                </p>
                <h3 className="mt-1 text-sm font-bold uppercase tracking-wide text-foreground group-hover:text-primary">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">
                  {item.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/news-events/news" className="btn btn-outline">
            All News
          </Link>
        </div>
      </div>
    </section>
  );
}
