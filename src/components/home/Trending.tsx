"use client";
import Image from "next/image";
import { useRef } from "react";

interface TrendingListing {
  image: string;
  title: string;
}

const HomeTrending = ({
  trendingListings,
}: {
  trendingListings: TrendingListing[];
}) => {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  console.log({ trendingListings });

  return (
    <div className="relative">
      <h2 className="text-[40px] leading-[1.2] font-semibold mb-6">
        Trending Destinations
      </h2>

      {/* Top Section */}
      <div className="flex flex-col md:flex-row gap-5">
        <div className="flex-1">
          <div className="card">
            <Image
              className="rounded-[16px] w-full h-[300px] md:h-[513px] object-cover"
              src="/product.png"
              alt="Beirut"
              width={631}
              height={513}
            />
            <h4 className="text-[24px] font-semibold mt-3">Beirut</h4>
          </div>
        </div>

        <div className="flex-1">
          <div className="grid grid-cols-2 gap-5">
            {["Aley", "Byblos", "Baalbek", "Tyre"].map((city) => (
              <div className="card" key={city}>
                <Image
                  className="rounded-[16px] w-full h-[228px] object-cover"
                  src="/product.png"
                  alt={city}
                  width={304}
                  height={228}
                />
                <h4 className="text-[24px] font-semibold mt-3">{city}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Scrollable Section */}
      <div className="relative mt-8">
        {/* Arrows – Desktop Only */}
        <button
          onClick={scrollLeft}
          className="hidden xl:flex absolute left-[-16px] top-1/2 -translate-y-1/2 z-30 w-[32px] h-[32px] rounded-full bg-[#353535] hover:bg-[#073A56] items-center justify-center"
        >
          <Image
            className="rotate-180"
            src="/chevron-arrow-white-right.svg"
            alt="Prev"
            width={8}
            height={8}
          />
        </button>

        <button
          onClick={scrollRight}
          className="hidden xl:flex absolute right-[-16px] top-1/2 -translate-y-1/2 z-30 w-[32px] h-[32px] rounded-full bg-[#353535] hover:bg-[#073A56] items-center justify-center"
        >
          <Image
            src="/chevron-arrow-white-right.svg"
            alt="Next"
            width={8}
            height={8}
          />
        </button>

        {/* Scroll Container */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto scroll-smooth scrollbar-hide"
        >
          {trendingListings?.map((item: any, index: number) => (
            <div
              key={index}
              className="card min-w-[220px] md:min-w-[260px] xl:min-w-[304px]"
            >
              <Image
                className="rounded-[16px] w-full h-[197px] object-cover"
                src={item?.image || "/product.png"}
                alt={item?.title}
                width={304}
                height={197}
              />
              <h4 className="text-[20px] font-semibold mt-3">{item?.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeTrending;
