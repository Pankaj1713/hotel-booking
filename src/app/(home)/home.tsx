"use client";
import { useEffect, useMemo } from "react";
import HeroSection from "@/components/home/HeroBanner";
import ExploreSection from "@/components/home/Explore";
import TrendingSection from "@/components/home/Trending";
import ShortsSection from "@/components/home/HomeShorts";
import VacationSection from "@/components/home/Vacation";
import SerenitySection from "@/components/home/Serenity";
import TrustSection from "@/components/home/Trust";
import DownloadAppsSection from "@/components/home/DownloadApps";
import ReviewsSection from "@/components/home/Reviews";
import FaqSection from "@/components/home/Faq";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store/store";
import { setShorts } from "@/store/slices/shortsSlice";

export default function Home({ data, shortsData }: any) {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (shortsData && shortsData.length > 0) {
      dispatch(setShorts(shortsData));
    }
  }, [shortsData, dispatch]);

  const exploreStays = useMemo(() => {
    const list = data?.properties || [];

    return list.map((item: any, index: number) => {
      const rawImage = item?.photos?.[0]?.url;
      const validImage =
        rawImage && !rawImage.includes("example.com") ? rawImage : "";

      return {
        id: item._id || index,
        title: item?.title,
        image: validImage,
        location:
          [item.address?.city, item.address?.country]
            .filter(Boolean)
            .join(", ") || "Unknown Location",
        price: item?.basePrice || 0,
        rating: item.rating || 0,
        reviews: item.review || 0,
        isWishlisted: false,
      };
    });
  }, [data]);

  const trendingListings = useMemo(() => {
    const list = data?.trendingDesignations || [];

    return list.map((item: any, index: number) => {
      const rawImage = item?.image;
      const validImage =
        rawImage && !rawImage.includes("example.com") ? rawImage : "";

      return {
        id: item._id || index,
        title: item?.name,
        image: validImage,
      };
    });
  }, [data]);

  return (
    <div>
      <HeroSection />
      <section className="mt-4">
        <div className="container mx-auto">
          <ExploreSection listings={exploreStays} />
        </div>
      </section>
      <section className="mt-20">
        <div className="container mx-auto">
          <TrendingSection trendingListings={trendingListings} />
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
