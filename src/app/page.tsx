import HeroSection from "@/components/home/HeroSection";
import DontGiveUpBanner from "@/components/home/DontGiveUpBanner";
import PastorsWelcome from "@/components/home/PastorsWelcome";
import LordsHourBanner from "@/components/home/LordsHourBanner";
import SermonsSection from "@/components/home/SermonsSection";
import EventsBar from "@/components/home/EventsBar";
import DailyDevotion from "@/components/home/DailyDevotion";
import TestimoniesSection from "@/components/home/TestimoniesSection";
import BottomColumns from "@/components/home/BottomColumns";
import LocationSection from "@/components/home/LocationSection";

// Regenerate at most once a day so the verse & devotion of the day advance
// automatically — no rebuild or manual posting required.
export const revalidate = 86400;

export default function Home() {
  return (
    <>
      <HeroSection />
      <DontGiveUpBanner />
      <PastorsWelcome />
      <LordsHourBanner />
      <SermonsSection />
      <EventsBar />
      <DailyDevotion />
      <TestimoniesSection />
      <BottomColumns />
      <LocationSection />
    </>
  );
}
