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
    <section className="py-10 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 text-center md:text-left">
        <h2 className="text-3xl md:text-[40px] text-[#073A56] font-bold leading-tight">
          What Our Guests Say
        </h2>
        <a className="primary-btn whitespace-nowrap" href="#">
          Review us on Google
        </a>
      </div>

      {/* Review Container */}
      <div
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

      {/* Arrows - Hidden on mobile (hidden), shown on tablet/desktop (md:flex) */}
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
      </div>
    </section>
  );
};

export default HomeReviews;
