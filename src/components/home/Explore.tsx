"use client";

import Image from "next/image";
import Link from "next/link";

interface Listing {
  id: number;
  title: string;
  price: number;
  rating: number;
  reviews: number;
  location: string;
  image: string;
  isWishlisted?: boolean;
}

const HeroBanner = ({ listings }: { listings: Listing[] }) => (
  <div>
    {/* HEADER */}
    <div className="flex justify-between items-center mb-10">
      <h2 className="md:text-[40px] text-[20px] leading-[1.2]">
        Explore Stays on{" "}
        <strong className="primary-text-color block">Lebnon Rental</strong>
      </h2>

      <Link className="outline-btn" href="/listing-all">
        Explore All{" "}
        <i>
          <Image src="/arrow-right-icon2.svg" width={16} height={13} alt="" />
        </i>
      </Link>
    </div>

    {/* LISTING GRID */}
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
      {listings.map((item) => (
        <div
          key={item.id}
          className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden"
        >
          <div className="relative">
            {/* Wishlist button */}
            <button
              className={`w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 
                bg-center bg-no-repeat bg-size-[19px]
                ${
                  item.isWishlisted
                    ? "bg-[url('/heart-red-icon.svg')]"
                    : "bg-[url('/heart-icon.svg')]"
                }`}
            />

            <Image
              src={item.image}
              alt={item.title}
              width={305}
              height={220}
              className="w-full h-[220px] object-cover"
            />
          </div>

          {/* CARD CONTENT */}
          <div className="p-4">
            <div className="space-y-2">
              <Link
                href={`/details/${item.id}`}
                className="text-base block font-semibold cursor-pointer hover:underline"
              >
                {item.title}
              </Link>

              <p className="flex items-center gap-1.5">
                <Image src="/star-icon.svg" width={16} height={16} alt="" />
                <span className="text-sm">
                  {item.rating} ({item.reviews})
                </span>
              </p>

              <p className="flex items-center gap-1.5">
                <Image
                  src="/location2-icon.svg"
                  width={12}
                  height={15}
                  alt=""
                />
                <span>{item.location}</span>
              </p>
            </div>

            {/* PRICE + DETAILS */}
            <div className="flex justify-between mt-6">
              <p className="primary-text-color">
                <strong>${item.price}</strong>/night
              </p>

              <Link
                href={`/details/${item.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-1.5 items-center"
              >
                <span className="underline hover:no-underline">
                  View Details
                </span>
                <Image
                  src="/arrow-right-icon.svg"
                  width={16}
                  height={13}
                  alt=""
                />
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default HeroBanner;
