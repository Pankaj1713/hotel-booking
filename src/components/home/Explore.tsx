"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Listing {
  id?: number | string;
  title?: string;
  name?: string;
  price?: number;
  rating?: number;
  reviews?: number;
  location?: string;
  address?: string;
  image: string;
  isWishlisted?: boolean;
}

const ListingImage = ({ src, alt }: { src: string; alt: string }) => {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={305}
      height={220}
      className="w-full h-[220px] object-cover"
      onError={() => setImgSrc("/product.png")}
    />
  );
};

const Explore = ({ listings }: { listings: Listing[] }) => {
  if (!listings || listings.length === 0) {
    return (
      <div className="py-20 text-center">
        <h3 className="text-xl font-semibold text-gray-600">
          No stays found at the moment.
        </h3>
        <p className="text-gray-500 mt-2">
          Please check back later or try a different search.
        </p>
      </div>
    );
  }

  return (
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
        {listings?.map((item, index) => {
          const title = item.title || item.name || "Untitled Listing";
          const location = item.location || item.address || "Unknown Location";
          const linkId = item.id || index;

          const initialImage = item.image || "/product.png";

          return (
            <div
              key={linkId}
              className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden flex flex-col"
            >
              <div className="relative">
                <button
                  className={`w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 
                  bg-center bg-no-repeat bg-size-[19px] shadow-sm z-10
                  ${
                    item.isWishlisted
                      ? "bg-[url('/heart-red-icon.svg')]"
                      : "bg-[url('/heart-icon.svg')]"
                  }`}
                  aria-label="Add to wishlist"
                />

                <ListingImage src={initialImage} alt={title} />
              </div>

              {/* CARD CONTENT */}
              <div className="p-4 flex flex-col flex-grow justify-between">
                <div className="space-y-2">
                  <Link
                    href={`/details/${linkId}`}
                    className="text-base block font-semibold cursor-pointer hover:underline line-clamp-1"
                  >
                    {title}
                  </Link>

                  {(item.rating !== undefined ||
                    item.reviews !== undefined) && (
                    <p className="flex items-center gap-1.5">
                      <Image
                        src="/star-icon.svg"
                        width={16}
                        height={16}
                        alt="star"
                      />
                      <span className="text-sm">
                        {item.rating || 0} ({item.reviews || 0})
                      </span>
                    </p>
                  )}

                  <p className="flex items-center gap-1.5 text-gray-500">
                    <Image
                      src="/location-icon.svg"
                      width={12}
                      height={15}
                      alt="location"
                    />
                    <span className="text-sm line-clamp-1">{location}</span>
                  </p>
                </div>

                <div className="flex justify-between items-end mt-6">
                  {item.price ? (
                    <p className="primary-text-color">
                      <strong>${item.price}</strong>/night
                    </p>
                  ) : (
                    <div />
                  )}

                  <Link
                    href={`/details/${linkId}`}
                    target="_blank"
                    className="flex gap-1.5 items-center text-sm font-medium"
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
          );
        })}
      </div>
    </div>
  );
};

export default Explore;
