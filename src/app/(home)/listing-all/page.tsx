"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";

// Components
import FilterModal from "@/components/modal/filter";
import Calendar from "@/components/ui/Calendar";
import CounterRow from "@/components/ui/CounterRow";
import GooglePlacesInput from "@/components/ui/GooglePlacesInput";
import { pluralize } from "@/utils/utils";

const ListingAll = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // --- Search Logic States ---
  const [showCalendar, setShowCalendar] = useState<
    "checkin" | "checkout" | null
  >(null);
  const [showGuests, setShowGuests] = useState(false);
  const [destination, setDestination] = useState("");
  const [dates, setDates] = useState({
    checkIn: null as Date | null,
    checkOut: null as Date | null,
  });
  const [guests, setGuests] = useState({ adults: 1, children: 0 });

  const formatDate = (d: Date | null) => (d ? format(d, "MMM dd") : "");

  // Handle Date Selection logic from Hero
  const handleDateSelect = useCallback(
    (date: Date) => {
      if (!dates.checkIn || (dates.checkIn && dates.checkOut)) {
        setDates({ checkIn: date, checkOut: null });
        setShowCalendar("checkout");
      } else {
        if (date < dates.checkIn) {
          setDates({ checkIn: date, checkOut: null });
        } else {
          setDates({ ...dates, checkOut: date });
          setShowCalendar(null);
        }
      }
    },
    [dates]
  );

  // Unified click-outside handler
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      // Filter Sidebar logic
      if (
        filterRef.current &&
        !filterRef.current.contains(target) &&
        !(target as Element).closest(".filter-button")
      ) {
        setIsFilterOpen(false);
      }

      // Close popups if clicking outside the search area
      if (!(target as Element).closest(".search-area-container")) {
        setShowCalendar(null);
        setShowGuests(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div>
      <div className="container mx-auto mb-20">
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="flex-1">
            {/* --- ADVANCED SEARCH BAR --- */}
            <div className="flex flex-col sm:flex-row gap-3 mt-8 mb-7 search-area-container">
              <div className="flex flex-col sm:flex-row flex-1 items-center border-0 sm:border sm:border-color rounded-[69px] min-h-[56px] pe-2 space-y-4 sm:space-y-0 relative">
                <div className="flex flex-1 w-full flex-col sm:flex-row items-center px-0 sm:px-4 space-y-4 sm:space-y-0">
                  {/* Location Input */}
                  <div className="location w-full">
                    <input
                      className="flex-1 w-full h-[56px] p-4 focus:outline-0 sm:border-0 border border-color rounded-[9px]"
                      placeholder="Location"
                      type="text"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                    />
                  </div>

                  <span className="border-l-1 border-color h-[22px] hidden sm:inline-block"></span>

                  {/* Dates Input */}
                  <div className="dates w-full relative">
                    <input
                      className="w-full h-[56px] p-4 rounded-[9px] border border-color sm:border-0 focus:outline-0 cursor-pointer"
                      placeholder="Select Date"
                      readOnly
                      value={
                        dates.checkIn
                          ? `${formatDate(dates.checkIn)} - ${formatDate(
                              dates.checkOut
                            )}`
                          : ""
                      }
                      onClick={() => {
                        setShowGuests(false);
                        setShowCalendar(
                          showCalendar === "checkin" ? null : "checkin"
                        );
                      }}
                    />
                    {showCalendar && (
                      <div className="absolute top-[60px] left-0 z-[60] bg-white shadow-2xl rounded-2xl border border-color min-w-[300px] sm:min-w-[600px] overflow-hidden">
                        <Calendar
                          checkIn={dates.checkIn}
                          checkOut={dates.checkOut}
                          onDateSelect={handleDateSelect}
                        />
                      </div>
                    )}
                  </div>

                  <span className="border-l-1 border-color h-[22px] hidden sm:inline-block"></span>

                  {/* Guests Input */}
                  <div className="person w-full relative">
                    <div
                      className="w-full h-[56px] rounded-[9px] p-4 border border-color sm:border-0 focus:outline-0 flex items-center cursor-pointer"
                      onClick={() => {
                        setShowCalendar(null);
                        setShowGuests(!showGuests);
                      }}
                    >
                      {pluralize(guests.adults + guests.children, "Guest")}
                    </div>
                    {showGuests && (
                      <div className="absolute top-[60px] right-0 z-[60] bg-white shadow-2xl rounded-2xl p-6 border border-color w-[280px]">
                        <CounterRow
                          label="Adults"
                          subLabel="18+"
                          value={guests.adults}
                          min={1}
                          onChange={(v) => setGuests({ ...guests, adults: v })}
                        />
                        <CounterRow
                          label="Children"
                          subLabel="2-12"
                          value={guests.children}
                          min={0}
                          onChange={(v) =>
                            setGuests({ ...guests, children: v })
                          }
                        />
                        <button
                          onClick={() => setShowGuests(false)}
                          className="w-full bg-[#073A56] text-white py-2 rounded-lg mt-2 font-medium"
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Search Button */}
                <div className="w-full sm:w-auto">
                  <button className="flex justify-center items-center w-full h-[56px] gap-2 sm:gap-0 sm:w-[32px] sm:h-[32px] bg-[#073A56] rounded-full transition-transform active:scale-95">
                    <i>
                      <Image
                        src="/search-icon.svg"
                        alt="Icon"
                        width={16}
                        height={16}
                      />
                    </i>
                    <span className="text-white text-base block sm:hidden">
                      Search
                    </span>
                  </button>
                </div>
              </div>

              {/* Filter Button */}
              <div>
                <button
                  className="filter-button flex w-full justify-center items-center px-7 py-4 gap-2 text-base text-[#073A56] h-[56px] rounded-[9px] border border-[#073A56] cursor-pointer transition-colors duration-300 hover:bg-gray-100"
                  onClick={() => setIsFilterOpen(true)}
                >
                  <i className="w-[15px] block">
                    <Image
                      src="/filter-icon.svg"
                      alt="Icon"
                      width={15}
                      height={14}
                    />
                  </i>
                  <span>Filter</span>
                </button>
              </div>
            </div>

            {/* --- LISTING GRID --- */}
            <section>
              <div className="relative">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {/* I suggest creating a single ListingAllCard component, but kept your structure below */}
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden"
                    >
                      <div className="relative">
                        <button className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px] border-0" />
                        <Image
                          src="/product.png"
                          alt="Product"
                          width={305}
                          height={220}
                          className="w-full h-[220px] object-cover"
                        />
                      </div>
                      <div className="p-4">
                        <div className="space-y-2">
                          <Link
                            href="/details"
                            className="text-base font-semibold block cursor-pointer hover:underline"
                          >
                            Seaside Serenity Villa
                          </Link>
                          <p className="flex items-center gap-1.5">
                            <i>
                              <Image
                                src="/star-icon.svg"
                                alt="Icon"
                                width={16}
                                height={16}
                              />
                            </i>
                            <span className="text-sm">4.5 (150)</span>
                          </p>
                          <p className="flex items-center gap-1.5 text-sm text-gray-500">
                            <i>
                              <Image
                                src="/location2-icon.svg"
                                alt="Icon"
                                width={12}
                                height={15}
                              />
                            </i>
                            <span>Beirut, Lebanon</span>
                          </p>
                        </div>
                        <div className="flex justify-between mt-6">
                          <p className="primary-text-color">
                            <strong>$100</strong>/night
                          </p>
                          <Link
                            className="flex gap-1.5 items-center"
                            href="/details"
                          >
                            <span className="underline hover:no-underline">
                              View Details
                            </span>
                            <i>
                              <Image
                                src="/arrow-right-icon.svg"
                                alt="Icon"
                                width={16}
                                height={13}
                              />
                            </i>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Slide-in filter window */}
            <div
              ref={filterRef}
              className={`fixed top-0 right-0 h-full w-full sm:w-[630px] bg-white shadow-lg z-[100] transform transition-transform duration-300 ${
                isFilterOpen ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="p-6 flex justify-between items-center border-b border-color">
                <h4 className="text-[24px] font-semibold">Filter</h4>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="flex justify-center items-center cursor-pointer w-[25px] h-[25px] bg-[#D60012] transition-colors hover:bg-red-500 rounded-full"
                >
                  <Image
                    src="/cross-icon.svg"
                    alt="Icon"
                    width={10}
                    height={10}
                  />
                </button>
              </div>
              <div className="p-6 overflow-y-auto h-[calc(100vh-80px)]">
                <FilterModal />
              </div>
            </div>
            {isFilterOpen && (
              <div className="fixed inset-0 bg-black opacity-30 z-[90]"></div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingAll;
