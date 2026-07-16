import Image from "next/image";
import { ImageIcon } from "lucide-react";

// Pass an array of image paths (e.g. "/images/children-gallery/1.jpg").
// While empty, tasteful placeholder tiles are shown.
export default function MinistryGallery({
  images = [],
  heading = "Moments & Memories",
  subtitle,
}: {
  images?: string[];
  heading?: string;
  subtitle?: string;
}) {
  const tiles = images.length > 0 ? images : Array(6).fill(null);

  return (
    <section className="bg-muted-surface py-14 lg:py-20">
      <div className="mx-auto max-w-[1100px] px-4 lg:px-8">
        <div className="text-center">
          <span className="section-accent mx-auto" />
          <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
            {heading}
          </h2>
          {subtitle && (
            <p className="mx-auto mt-3 max-w-lg text-sm text-text-muted">
              {subtitle}
            </p>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {tiles.map((src, i) => (
            <div
              key={i}
              className={`relative overflow-hidden bg-surface ${
                i % 5 === 0 ? "aspect-square" : "aspect-[4/3]"
              }`}
            >
              {src ? (
                <Image
                  src={src}
                  alt={`${heading} photo ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-muted-surface to-surface">
                  <ImageIcon
                    className="h-8 w-8 text-border"
                    strokeWidth={1.5}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {images.length === 0 && (
          <p className="mt-6 text-center text-xs uppercase tracking-[0.15em] text-text-muted">
            Photos coming soon
          </p>
        )}
      </div>
    </section>
  );
}
