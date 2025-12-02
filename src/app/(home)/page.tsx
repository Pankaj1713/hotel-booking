import HeroSection from "@/components/home/HeroBanner";
import ExploreSection from "@/components/home/Explore";
import TrendingSection from "@/components/home/Trending";
import ShortsSection from "@/components/home/Shorts";
import VacationSection from "@/components/home/Vacation";
import SerenitySection from "@/components/home/Serenity";
import TrustSection from "@/components/home/Trust";
import DownloadAppsSection from "@/components/home/DownloadApps";
import ReviewsSection from "@/components/home/Reviews";
import FaqSection from "@/components/home/Faq";
export default function Home() {
  const demoListings = [
    {
      id: 1,
      title: "Seaside Serenity Villa",
      price: 100,
      rating: 4.5,
      reviews: 150,
      location: "Beirut, Lebanon, Middle East",
      image: "/product.png",
      isWishlisted: false,
    },
    {
      id: 2,
      title: "Mountain View Apartment",
      price: 120,
      rating: 4.7,
      reviews: 98,
      location: "Beirut, Lebanon, Middle East",
      image: "/product.png",
      isWishlisted: true,
    },
    // Add as many as you want...
  ];

  return (
    <div>
      <HeroSection />
      <section className="mt-4">
        <div className="container mx-auto">
          <ExploreSection listings={demoListings} />
        </div>
      </section>
      <section className="mt-20">
        <div className="container mx-auto">
          <TrendingSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="container mx-auto">
          <ShortsSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="container mx-auto">
          <VacationSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="container mx-auto">
          <SerenitySection />
        </div>
      </section>
      <section className="mt-20">
        <div className="container mx-auto">
          <TrustSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="container mx-auto">
          <DownloadAppsSection />
        </div>
      </section>
      <section className="mt-20">
        <div className="container mx-auto">
          <ReviewsSection />
        </div>
      </section>

      <section className="mt-20 gray-bg-color-2 py-20">
        <div className="container mx-auto">
          <FaqSection />
        </div>
      </section>
    </div>
  );
}
