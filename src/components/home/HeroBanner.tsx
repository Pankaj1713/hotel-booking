"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { DayPicker } from "react-day-picker";
import type { DateRange } from "react-day-picker";
import { format } from "date-fns";
import "react-day-picker/dist/style.css";

const HeroBanner = () => {
  const router = useRouter();
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [showCalendar, setShowCalendar] = useState<
    "checkin" | "checkout" | null
  >(null);

  const checkInRef = useRef<HTMLDivElement | null>(null);
  const checkOutRef = useRef<HTMLDivElement | null>(null);

  const handleSearch = () => {
    router.push("/listing");
  };

  const today = new Date();

  // ✅ Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        checkInRef.current &&
        !checkInRef.current.contains(event.target as Node) &&
        checkOutRef.current &&
        !checkOutRef.current.contains(event.target as Node)
      ) {
        setShowCalendar(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="relative">
      <Image
        src="/hero-banner.png"
        alt="Hero Banner"
        width={1920}
        height={800}
        priority
        className="w-full h-[508px] object-cover rounded-bl-[30px] rounded-br-[30px]"
        sizes="100vw"
      />

      <div className="absolute left-0 right-0 top-60 z-10 px-8">
        <h2 className="font-bold text-white text-center text-[44px]">
          Stay the Way You Imagine
        </h2>
      </div>

      <div className="bg-white rounded-[16px] p-[20px] shadow-[0_12px_24px_0_rgba(0,0,0,0.12)] max-w-[1165px] mx-8 xl:mx-auto z-10 relative top-[-47px]">
        <div className="flex flex-col sm:flex-row gap-[10px]">
          {/* Destination */}
          <div className="relative w-full sm:w-[281px]">
            <input
              className="rounded-[9px] font-light border border-[#ccc] h-[60px] px-[16px] pe-12 text-[#353535] placeholder-[#606060] w-full"
              type="text"
              placeholder="Destination"
            />
            <i className="absolute top-5 right-5 z-10">
              <Image
                src="/location-icon.svg"
                alt="Icon"
                width={14}
                height={20}
              />
            </i>
          </div>

          {/* Check-in */}
          <div ref={checkInRef} className="relative w-full sm:w-[181px]">
            <button
              onClick={() =>
                setShowCalendar(showCalendar === "checkin" ? null : "checkin")
              }
              className="rounded-[9px] font-light border border-[#ccc] h-[60px] px-[16px] text-[#353535] placeholder-[#606060] w-full text-left flex items-center justify-between hover:bg-gray-50"
            >
              <span
                className={
                  dateRange?.from ? "text-[#353535]" : "text-[#606060]"
                }
              >
                {dateRange?.from
                  ? format(dateRange.from, "MMM dd")
                  : "Check-in"}
              </span>
              <Image
                src="/calender-icon.svg"
                alt="Icon"
                width={21}
                height={21}
              />
            </button>

            {showCalendar === "checkin" && (
              <div className="absolute top-full mt-2 bg-white border border-[#ccc] rounded-[9px] shadow-lg z-20 p-4">
                <DayPicker
                  className="horizontal-calendar"
                  mode="range"
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={1}
                  disabled={{ before: today }}
                />
              </div>
            )}
          </div>

          {/* Check-out */}
          <div ref={checkOutRef} className="relative w-full sm:w-[181px]">
            <button
              onClick={() =>
                setShowCalendar(showCalendar === "checkout" ? null : "checkout")
              }
              className="rounded-[9px] font-light border border-[#ccc] h-[60px] px-[16px] text-[#353535] placeholder-[#606060] w-full text-left flex items-center justify-between hover:bg-gray-50"
            >
              <span
                className={dateRange?.to ? "text-[#353535]" : "text-[#606060]"}
              >
                {dateRange?.to ? format(dateRange.to, "MMM dd") : "Check-out"}
              </span>
              <Image
                src="/calender-icon.svg"
                alt="Icon"
                width={21}
                height={21}
              />
            </button>

            {showCalendar === "checkout" && (
              <div className="absolute top-full mt-2 bg-white border border-[#ccc] rounded-[9px] shadow-lg z-20 p-4">
                <DayPicker
                  className="horizontal-calendar"
                  mode="range"
                  selected={dateRange}
                  onSelect={setDateRange}
                  numberOfMonths={1}
                  disabled={{ before: today }}
                />
              </div>
            )}
          </div>

          {/* Person */}
          <div className="relative w-full sm:w-[241px]">
            <input
              className="rounded-[9px] font-light border border-[#ccc] h-[60px] px-[16px] pe-12 text-[#353535] placeholder-[#606060] w-full"
              type="text"
              placeholder="Person"
            />
            <i className="absolute top-5 right-5 z-10">
              <Image src="/user-icon.svg" alt="Icon" width={14} height={20} />
            </i>
          </div>

          {/* Search Button */}
          <div className="relative w-full sm:w-[192px]">
            <button
              onClick={handleSearch}
              className="primary-btn justify-center items-center gap-2 h-[60px] w-full flex"
            >
              <i>
                <Image
                  src="/search-icon.svg"
                  alt="Icon"
                  width={16}
                  height={16}
                />
              </i>
              <span>Search</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
