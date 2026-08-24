import type { Metadata } from "next";
import Image from "next/image";
import { getPageBanner } from "@/lib/content-source";
import GivingForm from "@/components/get-involved/GivingForm";

export const metadata: Metadata = {
  title: "Give",
  description:
    "Give online to support the work of TLPCI — tithes, offerings, missions, and building — by Mobile Money or bank card.",
};

export const revalidate = 300;

export default async function GivePage() {
  const banner = await getPageBanner("Give");
  return (
    <>
      {/* Top banner photo — like the COP page */}
      <section className="relative h-[280px] w-full overflow-hidden md:h-[400px]">
        <Image
          src={banner || "https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=1800&q=80"}
          alt="Our church congregation"
          fill
          className="object-cover"
          sizes="100vw"
          priority
        />
      </section>

      {/* Heading + thank you + scriptures */}
      <section className="bg-white">
        <div className="mx-auto max-w-[900px] px-4 pb-6 pt-14 text-center lg:px-8 lg:pt-20">
          <h1 className="font-serif text-3xl font-bold leading-snug text-foreground md:text-5xl">
            How you can give and help{" "}
            <span className="uppercase">our</span> Church
          </h1>
          <p className="mx-auto mt-10 max-w-2xl leading-relaxed text-text-muted">
            Thank you for considering giving to The Lord&apos;s Pentecostal
            Church International. Your contribution helps support life changing
            ministries while also helping us reach our community and the world
            with the Gospel of Jesus Christ.
          </p>
          <div className="mx-auto mt-10 max-w-2xl space-y-8 leading-relaxed text-text-muted">
            <p>
              <strong className="text-foreground">2 Corinthians 9:7</strong> —
              Every man according as he purposeth in his heart, so let him give;
              not grudgingly, or of necessity: for God loveth a cheerful giver.
            </p>
            <p>
              <strong className="text-foreground">Luke 6:38</strong> — Give, and
              it shall be given unto you; good measure, pressed down, and shaken
              together, and running over, shall men give into your bosom. For
              with the same measure that ye mete withal it shall be measured to
              you again.
            </p>
          </div>
        </div>
      </section>

      {/* Ways you can give */}
      <section className="bg-white pb-16 pt-14 lg:pb-20 lg:pt-16">
        <div className="mx-auto max-w-[900px] px-4 text-center lg:px-8">
          <p className="font-serif text-lg font-bold lowercase tracking-wide text-foreground">
            ways you can <span className="capitalize">Give</span>:
          </p>
          <div className="mt-12 grid gap-14 sm:grid-cols-2">
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Mobile Money
              </h2>
              <p className="mx-auto mt-4 max-w-xs leading-relaxed text-text-muted">
                Give from your MoMo wallet — select Mobile Money below and
                approve the prompt on your phone.
              </p>
              <a href="#give-online" className="btn btn-primary mt-6">
                Give Now
              </a>
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-foreground">
                Bank Card
              </h2>
              <p className="mx-auto mt-4 max-w-xs leading-relaxed text-text-muted">
                Give with your debit or credit card through our secure payment
                provider.
              </p>
              <a href="#give-online" className="btn btn-primary mt-6">
                Give Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Giving form */}
      <section
        id="give-online"
        className="scroll-mt-24 border-t border-border bg-muted-surface py-16 lg:py-24"
      >
        <div className="mx-auto max-w-[620px] px-4 lg:px-8">
          <GivingForm />
        </div>
      </section>
    </>
  );
}
