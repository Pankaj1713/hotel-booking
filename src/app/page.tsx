import Image from "next/image";
import HeroSection from "@/components/home/HeroBanner"
import ExploreSection from "@/components/home/Explore"
import TrendingSection from "@/components/home/Trending"
import ShortsSection from "@/components/home/Shorts"
import VacationSection from "@/components/home/Vacation"
import SerenitySection from "@/components/home/Serenity";
import TrustSection from "@/components/home/Trust";
import DownloadAppsSection from "@/components/home/DownloadApps";
import ReviewsSection from "@/components/home/Reviews";
import FaqSection from "@/components/home/Faq"
export default function Home() {
  return (
    <div>
      <HeroSection />
      <section className="mt-4">
        <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
          <ExploreSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
          <TrendingSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
          <ShortsSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
          <VacationSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
          <SerenitySection />
        </div>
      </section>
      <section className="mt-20">
        <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
          <TrustSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
          <DownloadAppsSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
          <ReviewsSection />
        </div>
      </section>

      <section className="mt-20 gray-bg-color-2 py-20">
        <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
          <FaqSection />
        </div>
      </section>

    </div>
  );
}
