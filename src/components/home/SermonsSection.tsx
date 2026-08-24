import Link from "next/link";
import { Headphones, Play } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { sermons as fallbackSermons } from "@/data/content";
import type { SermonItem } from "@/lib/content-source";

const thumbClasses = ["card-thumb-1", "card-thumb-2", "card-thumb-3"];

export default function SermonsSection({ sermons }: { sermons?: SermonItem[] }) {
  const list = sermons && sermons.length ? sermons : fallbackSermons;
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <SectionHeading title="Sermons" />

        <div className="grid gap-6 md:grid-cols-3">
          {list.slice(0, 3).map((sermon, i) => (
            <article key={sermon.id} className="card-shadow overflow-hidden">
              <div className={`relative h-52 ${thumbClasses[i % thumbClasses.length]}`}>
                <span className="date-badge absolute left-3 top-3">{sermon.date}</span>
              </div>
              <div className="p-5">
                <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">{sermon.category}</p>
                <h3 className="mb-4 text-[15px] font-bold leading-snug text-foreground">
                  <Link href="/media/sermons" className="hover:text-primary hover:underline">
                    {sermon.title}
                  </Link>
                </h3>
                <div className="flex gap-5">
                  <Link
                    href="/media/livestream"
                    className="flex items-center gap-1.5 text-xs font-medium text-foreground hover:text-primary"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Watch Video
                  </Link>
                  <Link
                    href="/media/sermons"
                    className="flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-primary"
                  >
                    <Headphones className="h-3.5 w-3.5" />
                    Listen to Audio
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
