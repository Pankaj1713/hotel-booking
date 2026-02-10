"use client";

import { User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";

const HomeShorts = () => {
  const shortsData = useSelector((state: any) => state?.shorts?.list || []);
  if (!shortsData || shortsData.length === 0) {
    return null;
  }

  return (
    <div className="relative">
      {/* Title */}
      <h2 className="text-[40px] leading-[1.2] font-semibold mb-6">
        Explore Shorts of Properties
      </h2>

      <div className="relative">
        {/* Desktop Arrows */}
        <div className="absolute h-[40px] top-0 bottom-0 my-auto z-20 left-0 right-0 mx-[-20px] hidden xl:flex justify-between pointer-events-none">
          <button className="w-[40px] h-[40px] pointer-events-auto rounded-full bg-[#353535] flex justify-center items-center hover:bg-[#073A56] transition">
            <Image
              className="rotate-180"
              src="/chevron-arrow-white-right.svg"
              alt="Prev"
              width={12}
              height={7}
            />
          </button>
          <button className="w-[40px] h-[40px] pointer-events-auto rounded-full bg-[#353535] flex justify-center items-center hover:bg-[#073A56] transition">
            <Image
              src="/chevron-arrow-white-right.svg"
              alt="Next"
              width={12}
              height={7}
            />
          </button>
        </div>

        {/* Shorts Grid */}
        <div className="flex flex-col lg:flex-row gap-5">
          {shortsData?.map((item: any, index: number) => {
            const userImage = item?.user?.image;
            const userName = item?.propertyId?.title;
            const initial = userName ? userName.charAt(0).toUpperCase() : null;

            return (
              <Link
                href={`/shorts?shortId=${item._id}`}
                key={item._id || index}
                className="relative overflow-hidden rounded-[16px] h-[300px] md:h-[300px] md:flex-1 block group"
              >
                {/* Background Image */}
                <Image
                  src={item?.thumbnail || "/placeholder-shorts.jpg"}
                  alt={item?.propertyId?.title || "Property Short"}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  priority={index === 0}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10">
                  <div className="flex items-center gap-2 absolute left-4 bottom-4 w-[90%]">
                    <div className="relative w-[40px] h-[40px] shrink-0">
                      {userImage ? (
                        <Image
                          src={userImage}
                          alt="Author"
                          fill
                          className="rounded-full object-cover border border-white/20"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full bg-[#073A56] border border-white/20 flex items-center justify-center text-white">
                          {initial ? (
                            <span className="text-sm font-bold">{initial}</span>
                          ) : (
                            <User size={20} />
                          )}
                        </div>
                      )}
                    </div>

                    <div className="min-w-0">
                      <h6 className="text-sm sm:text-base font-semibold text-white truncate">
                        {item?.propertyId?.title || "Untitled Property"}
                      </h6>
                      <p className="text-xs sm:text-sm text-white/90 flex items-center gap-1.5 mt-0.5">
                        <Image
                          src="/eye-icon.svg"
                          alt="views"
                          width={17}
                          height={14}
                          className="opacity-80"
                        />
                        {item.viewsCount || 0} views
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HomeShorts;
