import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { CHURCH_LOGO } from "@/lib/constants";
import { events } from "@/data/content";

// Poster images live in /public/images/events/ — add a filename here when a
// poster is ready and the placeholder is replaced automatically.
const posters: Record<number, string> = {
  // 1: "/images/events/workers-training.jpg",
};

export default function EventsBar() {
  const featured = events.slice(0, 3);

  return (
    <section className="bg-muted-surface py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <SectionHeading title="Upcoming Events">
          <Link
            href="/news-events/events"
            className="btn btn-primary hidden shrink-0 sm:inline-block"
          >
            More Events
          </Link>
        </SectionHeading>

        <div className="mx-auto grid max-w-[420px] gap-6 md:mx-0 md:max-w-none md:grid-cols-3">
          {featured.map((event) => {
            const poster = posters[event.id];
            return (
              <Link
                key={event.id}
                href="/news-events/events"
                className="card-shadow group block overflow-hidden transition-shadow hover:shadow-lg"
              >
                {/* Poster: square frame; object-contain guarantees the full
                    poster is always visible, never cropped */}
                <div className="relative aspect-square w-full overflow-hidden bg-white">
                  {poster ? (
                    <Image
                      src={poster}
                      alt={`${event.title} poster`}
                      fill
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 border-b border-border-subtle bg-gradient-to-b from-white to-muted-surface p-6 text-center">
                      <Image
                        src={CHURCH_LOGO}
                        alt=""
                        width={64}
                        height={64}
                        className="h-16 w-16 object-contain opacity-90"
                      />
                      <span className="date-badge">{event.date}</span>
                      <p className="text-xs uppercase tracking-[0.2em] text-text-muted">
                        Poster coming soon
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-primary">
                    {event.category}
                  </p>
                  <h3 className="mt-1 font-bold text-foreground group-hover:text-primary">
                    {event.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-muted">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-primary" />
                      {event.date} · {event.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                      {event.location}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link href="/news-events/events" className="btn btn-primary">
            More Events
          </Link>
        </div>
      </div>
    </section>
  );
}
