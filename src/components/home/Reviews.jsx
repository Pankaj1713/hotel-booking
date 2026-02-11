"use client";

import { useRef } from "react";
import Image from "next/image";

const REVIEWS = [
  {
    id: 1,
    name: "William",
    image: "/profile.png",
    rating: 5,
    comment:
      "Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem.",
  },
  {
    id: 2,
    name: "Sarah",
    image: "/profile.png",
    rating: 5,
    comment:
      "Nullam vel est non purus aliquam pretium eget sit amet nulla. Aenean quis felis quis nulla.",
  },
  {
    id: 3,
    name: "Michael",
    image: "/profile.png",
    rating: 5,
    comment:
      "Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem. Nullam vel est non purus.",
  },
  {
    id: 4,
    name: "Jessica",
    image: "/profile.png",
    rating: 4,
    comment:
      "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
  },
];

const HomeReviews = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === "left"
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;

      scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  return (
    <section className="py-16 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6 text-center md:text-left">
        <h2 className="text-3xl md:text-[40px] text-[#073A56] font-bold leading-tight">
          What Our Guests Say
        </h2>
        <a
          className="primary-btn whitespace-nowrap px-6 py-3 bg-[#073A56] text-white rounded-lg hover:bg-opacity-90 transition-all"
          href="#"
        >
          Review us on Google
        </a>
      </div>

      {/* <div
        ref={scrollRef}
        className="flex flex-row gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {REVIEWS.map((review) => (
          <div
            key={review.id}
            className="min-w-[85%] md:min-w-[calc(33.333%-16px)] snap-start rounded-[16px] border border-color p-6 md:p-8 flex flex-col gap-4 bg-white"
          >
            <div className="flex items-center gap-3">
              <Image
                className="rounded-full object-cover"
                src={review.image}
                alt={review.name}
                width={40}
                height={40}
              />
              <div>
                <h6 className="font-semibold text-[#073A56]">{review.name}</h6>
                <div className="flex gap-1 mt-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <Image
                      key={i}
                      src="/rating-star.svg"
                      alt="Star"
                      width={16}
                      height={16}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="light-text-color text-sm leading-relaxed">
              {review.comment}
            </p>
          </div>
        ))}
      </div>

      <div className="hidden md:flex mt-8 justify-center gap-4">
        <button
          onClick={() => scroll("left")}
          className="w-10 h-10 rounded-full bg-[#353535] flex justify-center items-center transition-all hover:bg-[#073A56] active:scale-95"
          aria-label="Previous slide"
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
          onClick={() => scroll("right")}
          className="w-10 h-10 rounded-full bg-[#353535] flex justify-center items-center transition-all hover:bg-[#073A56] active:scale-95"
          aria-label="Next slide"
        >
          <Image
            src="/chevron-arrow-white-right.svg"
            alt="Next"
            width={8}
            height={8}
          />
        </button>
      </div> */}

      {/* Attractive Coming Soon Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 opacity-60">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative overflow-hidden group"
          >
            {/* Subtle Loading Pulse */}
            <div className="animate-pulse">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-5 h-5 bg-gray-200 rounded-full" />
                ))}
              </div>
              <div className="h-4 bg-gray-200 rounded w-full mb-3"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6 mb-6"></div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-3 bg-gray-100 rounded w-1/3"></div>
                </div>
              </div>
            </div>

            {/* Overlay Text - Only shows on the middle card or all */}
            {item === 2 && (
              <div className="absolute inset-0 flex items-center justify-center bg-white/10 backdrop-blur-[2px]">
                <span className="bg-[#073A56] text-white px-6 py-2 rounded-full font-medium shadow-lg transform -rotate-2">
                  Stories arriving soon...
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default HomeReviews;
