"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";

// Components
import FilterModal from "@/components/modal/filter";
import Calendar from "@/components/ui/Calendar";
import CounterRow from "@/components/ui/CounterRow";
import { pluralize } from "@/utils/utils";

const Listing = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // --- Functional States ---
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

  // Handle Date Selection Logic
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

  // Click Outside Logic
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      // Close Filter
      if (
        filterRef.current &&
        !filterRef.current.contains(target) &&
        !(target as Element).closest(".filter-button")
      ) {
        setIsFilterOpen(false);
      }
      // Close Popups if clicking anywhere outside the search container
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
            {/* Search Bar Container */}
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

                  {/* Dates Input (Triggers Calendar) */}
                  <div className="dates w-full relative">
                    <input
                      className="w-full h-[56px] p-4 rounded-[9px] border border-color sm:border-0 focus:outline-0 cursor-pointer"
                      placeholder="Select Date"
                      readOnly
                      value={
                        dates.checkIn
                          ? `${formatDate(dates.checkIn)}${
                              dates.checkOut
                                ? ` - ${formatDate(dates.checkOut)}`
                                : ""
                            }`
                          : ""
                      }
                      onClick={() => {
                        setShowGuests(false); // Close Guests when opening Calendar
                        setShowCalendar(showCalendar ? null : "checkin");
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

                  {/* Persons / Guests Input */}
                  <div className="person w-full relative">
                    <div
                      className="w-full h-[56px] rounded-[9px] p-4 border border-color sm:border-0 focus:outline-0 flex items-center cursor-pointer whitespace-nowrap"
                      onClick={() => {
                        setShowCalendar(null); // Close Calendar when opening Guests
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
                  </i>{" "}
                  <span>Filter</span>
                </button>
              </div>
            </div>

            {/* Listing Grid Section */}
            <section>
              <div className="relative">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                  {[...Array(6)].map((_, i) => (
                    <div
                      key={i}
                      className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden"
                    >
                      <div className="relative">
                        <button
                          className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px] border-0 outline-0"
                          aria-label="Wishlist"
                        />
                        <Image
                          src="/product.png"
                          alt="Property"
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
                            </i>{" "}
                            <span className="text-sm text-gray-600">
                              4.5 (150)
                            </span>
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
                            </span>{" "}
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
                  className="flex justify-center items-center cursor-pointer w-[25px] h-[25px] bg-[#D60012] rounded-full transition-colors hover:bg-red-500"
                >
                  <Image
                    src="/cross-icon.svg"
                    alt="Icon"
                    width={10}
                    height={10}
                  />
                </button>
              </div>
              <div className="p-6">
                <FilterModal />
              </div>
            </div>
            {isFilterOpen && (
              <div className="fixed inset-0 bg-black opacity-30 z-[90]"></div>
            )}
          </div>

          {/* Map Side Section */}
          <div className="flex-1 relative">
            <div className="sticky top-[110px] rounded-[32px] overflow-hidden mt-6 border-0 h-[78vh] z-0">
              <div className="absolute top-0 left-0 right-0 p-7 z-10">
                <div className="flex justify-between">
                  <button className="w-[40px] h-[40px] bg-white flex justify-center items-center rounded-full shadow-[0px_4px_12px_0px_#0000001F] hover:bg-gray-100 transition-colors">
                    <Image
                      src="/cross-black-icon.svg"
                      alt="Icon"
                      width={13}
                      height={13}
                    />
                  </button>
                  <button className="w-[40px] h-[40px] bg-white flex justify-center items-center rounded-full shadow-[0px_4px_12px_0px_#0000001F] hover:bg-gray-100 transition-colors">
                    <Image
                      src="/extend-black-icon.svg"
                      alt="Icon"
                      width={13}
                      height={13}
                    />
                  </button>
                </div>
              </div>
              <iframe
                className="border-0 w-full h-full"
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d2965.0824050173574!2d-93.63905729999999!3d41.998507000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sWebFilings%2C+University+Boulevard%2C+Ames%2C+IA!5e0!3m2!1sen!2sus!4v1390839289319"
                title="Property Map"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listing;
