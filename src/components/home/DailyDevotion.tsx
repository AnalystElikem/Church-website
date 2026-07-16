import { BookOpen, HelpCircle } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { getDailyDevotion } from "@/lib/daily";

// Server component — today's devotion is chosen deterministically at render.
// Updates daily on its own (homepage revalidates); nothing to post each day.
export default function DailyDevotion() {
  const devotion = getDailyDevotion();
  const dateLabel = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <SectionHeading title="Today's Devotion" />

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-8">
          {/* Devotional */}
          <article className="card-shadow flex flex-col p-6 md:p-9">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
              Daily Devotional · {dateLabel}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-bold text-foreground md:text-3xl">
              {devotion.topic}
            </h3>

            <blockquote className="mt-5 border-l-2 border-primary bg-primary-subtle p-4 md:p-5">
              <p className="italic leading-relaxed text-foreground">
                &ldquo;{devotion.verse}&rdquo;
              </p>
              <cite className="mt-2 block text-sm font-bold not-italic text-primary">
                — {devotion.ref}
              </cite>
            </blockquote>

            <div className="mt-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-text-muted">
                <BookOpen className="h-4 w-4 text-primary" />
                Key Message
              </p>
              <p className="mt-2 text-justify leading-relaxed text-text-muted">
                {devotion.message}
              </p>
            </div>

            <div className="mt-6">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-text-muted">
                <HelpCircle className="h-4 w-4 text-primary" />
                Reflection
              </p>
              <p className="mt-2 italic leading-relaxed text-foreground">
                {devotion.question}
              </p>
            </div>
          </article>

          {/* Our Prayer For You */}
          <aside className="flex flex-col justify-center bg-footer-bg p-6 text-white md:p-9">
            <span className="section-accent" />
            <h3 className="text-xl font-bold uppercase tracking-wide md:text-2xl">
              Our Prayer For You
            </h3>
            <p className="mt-5 text-justify leading-relaxed text-white/85">
              {devotion.prayer}
            </p>
            <p className="mt-6 text-sm italic text-white/60">
              — from today&apos;s devotion, {devotion.ref}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
