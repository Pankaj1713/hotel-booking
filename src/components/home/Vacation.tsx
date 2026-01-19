"use client";
import Image from "next/image";
import { useRef } from "react";

const Vacation: React.FC = () => {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scrollLeft = (): void => {
    sliderRef.current?.scrollBy({
      left: -300,
      behavior: "smooth",
    });
  };

  const scrollRight = (): void => {
    sliderRef.current?.scrollBy({
      left: 300,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative">
      {/* Background Image */}
      <Image
        className="rounded-[12px] w-full h-[280px] sm:h-[380px] md:h-[480px] lg:h-[565px] object-cover"
        src="/vacation-bg.png"
        alt="Vacation"
        width={1280}
        height={565}
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 p-4 sm:p-6 md:p-10 lg:p-16">
        {/* Heading */}
        <h2 className="text-[22px] sm:text-[28px] md:text-[34px] lg:text-[40px] text-white font-semibold max-w-[520px]">
          Find vacation rentals with all the comfort of home
        </h2>

        {/* Card Section */}
        <div className="relative mt-8 md:mt-12">
          {/* Arrows – Desktop Only */}
          <button
            type="button"
            onClick={scrollLeft}
            className="hidden xl:flex absolute left-[-16px] top-1/2 -translate-y-1/2 z-30 w-[36px] h-[36px] rounded-full bg-[#353535] hover:bg-[#073A56] items-center justify-center"
          >
            <Image
              className="rotate-180"
              src="/chevron-arrow-white-right.svg"
              alt="Prev"
              width={10}
              height={10}
            />
          </button>

          <button
            type="button"
            onClick={scrollRight}
            className="hidden xl:flex absolute right-[-16px] top-1/2 -translate-y-1/2 z-30 w-[36px] h-[36px] rounded-full bg-[#353535] hover:bg-[#073A56] items-center justify-center"
          >
            <Image
              src="/chevron-arrow-white-right.svg"
              alt="Next"
              width={10}
              height={10}
            />
          </button>

          {/* Cards Container */}
          <div className="bg-white rounded-[20px] p-4 sm:p-5">
            <div
              ref={sliderRef}
              className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide"
            >
              {(
                [
                  "Pet Friendly",
                  "Pool",
                  "Wifi",
                  "Kitchen",
                  "Car Parking",
                ] as const
              ).map((title) => (
                <div
                  key={title}
                  className="relative overflow-hidden rounded-[12px] min-w-[220px] sm:min-w-[260px] md:min-w-[280px]"
                >
                  <Image
                    className="w-full h-[160px] sm:h-[180px] md:h-[201px] object-cover"
                    src="/product.png"
                    alt={title}
                    width={305}
                    height={201}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                    <h6 className="text-white font-semibold text-sm sm:text-base p-4">
                      {title}
                    </h6>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vacation;
