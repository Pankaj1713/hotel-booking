"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import moment from "moment";
import { useSearchParams, useRouter } from "next/navigation";
import InfiniteScroll from "react-infinite-scroll-component";

// Components
import FilterModal from "@/components/modal/filter";
import Calendar from "@/components/ui/Calendar";
import CounterRow from "@/components/ui/CounterRow";
import GooglePlacesInput from "@/components/ui/GooglePlacesInput";
import { pluralize } from "@/utils/utils";
import { getAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";

// Types
interface Property {
  _id: string;
  title: string;
  description: string;
  photos: { url: string; type: string }[];
  basePrice: number;
  rating: number;
  reviewCount: number;
  placeType: string;
  placeCategory: string;
}

// --- SKELETON COMPONENT ---
const PropertySkeleton = () => (
  <div className="card rounded-[16px] border border-gray-200 overflow-hidden animate-pulse">
    <div className="w-full h-[220px] bg-gray-200" />
    <div className="p-4 space-y-3">
      <div className="h-6 bg-gray-200 rounded w-3/4" />
      <div className="h-4 bg-gray-200 rounded w-1/4" />
      <div className="flex justify-between mt-6">
        <div className="h-5 bg-gray-200 rounded w-1/3" />
        <div className="h-5 bg-gray-200 rounded w-1/4" />
      </div>
    </div>
  </div>
);

const Listing = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // --- UI STATE ---
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const [showCalendar, setShowCalendar] = useState<
    "checkin" | "checkout" | null
  >(null);
  const [showGuests, setShowGuests] = useState(false);

  // --- SEARCH STATE ---
  const [destination, setDestination] = useState("");
  const [coordinates, setCoordinates] = useState({ lat: 0, lng: 0 });
  const [dates, setDates] = useState<{
    checkIn: Date | null;
    checkOut: Date | null;
  }>({
    checkIn: null,
    checkOut: null,
  });
  // Guests state remains separate for UI, but summed for API
  const [guests, setGuests] = useState({ adults: 1, children: 0 });

  // --- FILTER STATE (To support all params) ---
  const [filters, setFilters] = useState({
    placeType: "",
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
    beds: "",
    bathrooms: "",
    amenities: "",
    isAllowPets: "",
    isSmoking: "",
    isInfant: "",
  });

  // --- DATA STATE ---
  const [properties, setProperties] = useState<Property[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);

  const formatDate = (d: Date | null) => (d ? moment(d).format("MMM DD") : "");

  // --- 1. INITIALIZATION (Decode URL & Fetch) ---
  useEffect(() => {
    const encodedData = searchParams.get("q");

    if (encodedData) {
      try {
        const decodedString = atob(encodedData);
        const data = JSON.parse(decodedString);

        // A. Populate UI State from URL Data
        setCoordinates({
          lat: parseFloat(data.lat || "0"),
          lng: parseFloat(data.long || "0"),
        });

        // Handle Dates
        const checkInVal = data.checkIn ? new Date(data.checkIn) : null;
        const checkOutVal = data.checkOut ? new Date(data.checkOut) : null;
        setDates({ checkIn: checkInVal, checkOut: checkOutVal });

        // Handle Guests (If passed in URL, otherwise default)
        // Note: API takes 'guests' count, but UI needs split.
        // We'll default to 1 adult if not explicit.
        if (data.guests) {
          setGuests({ adults: parseInt(data.guests), children: 0 });
        }

        // B. Fetch Initial Data
        resetAndFetch(data);
      } catch (error) {
        console.error("Failed to decode search params:", error);
        setIsLoadingInitial(false);
      }
    } else {
      // Fallback: Fetch default location
      resetAndFetch({ lat: 0, long: 0 });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const resetAndFetch = (data: any) => {
    setProperties([]);
    setPage(0);
    setHasMore(true);
    // Pass 'false' for isLoadMore
    fetchProperties(0, data, false);
  };

  // --- 2. API CALL ---
  const fetchProperties = async (
    pageParam: number,
    overrideData: any,
    isLoadMore: boolean
  ) => {
    if (!isLoadMore) setIsLoadingInitial(true);

    try {
      // 1. Prepare Data Sources (Override > State)
      const lat = overrideData?.lat ?? coordinates.lat;
      const long = overrideData?.long ?? coordinates.lng;

      // Dates: Convert UI 'checkIn' -> API 'startDate'
      const checkInObj = overrideData?.checkIn
        ? new Date(overrideData.checkIn)
        : dates.checkIn;
      const checkOutObj = overrideData?.checkOut
        ? new Date(overrideData.checkOut)
        : dates.checkOut;

      const startDate = checkInObj
        ? moment(checkInObj).format("YYYY-MM-DD")
        : "";
      const endDate = checkOutObj
        ? moment(checkOutObj).format("YYYY-MM-DD")
        : "";

      // Guests: Sum adults + children
      const totalGuests = guests.adults + guests.children || 1;

      // 2. Build Query Object matching your API spec
      const queryObj = {
        lat: lat,
        long: long,
        startDate: startDate, // API expects startDate
        endDate: endDate, // API expects endDate
        placeType: filters.placeType,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        bedrooms: filters.bedrooms,
        beds: filters.beds,
        bathrooms: filters.bathrooms,
        amenities: filters.amenities,
        isAllowPets: filters.isAllowPets,
        isSmoking: filters.isSmoking,
        isInfant: filters.isInfant,
        page: pageParam,
        limit: 10,
        guests: totalGuests, // Single sum field
      };

      // Remove empty keys to keep URL clean
      const cleanQuery = Object.fromEntries(
        Object.entries(queryObj).filter(
          ([_, v]) => v !== "" && v !== null && v !== undefined
        )
      );

      const queryString = new URLSearchParams(cleanQuery as any).toString();

      // 3. Execute Request
      // NOTE: Using APIS.HOME_SEARCH as requested
      const response = await getAPI(`${APIS.HOME_SEARCH}?${queryString}`);

      if (response?.data?.properties) {
        const newProperties = response.data.properties;

        if (isLoadMore) {
          setProperties((prev) => [...prev, ...newProperties]);
        } else {
          setProperties(newProperties);
        }

        // Stop infinite scroll if we got fewer items than limit
        if (newProperties.length < 10) {
          setHasMore(false);
        }
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Failed to fetch properties:", error);
      setHasMore(false);
    } finally {
      setIsLoadingInitial(false);
    }
  };

  // --- 3. FETCH NEXT PAGE ---
  const fetchMoreData = () => {
    const nextPage = page + 1;
    setPage(nextPage);

    // Pass current state as override data to maintain consistency
    const currentData = {
      lat: coordinates.lat,
      long: coordinates.lng,
      checkIn: dates.checkIn,
      checkOut: dates.checkOut,
    };

    fetchProperties(nextPage, currentData, true);
  };

  // --- 4. HANDLE NEW SEARCH (Update URL) ---
  const handleSearch = () => {
    const startDate = dates.checkIn
      ? moment(dates.checkIn).format("YYYY-MM-DD")
      : "";
    const endDate = dates.checkOut
      ? moment(dates.checkOut).format("YYYY-MM-DD")
      : "";

    // Prepare data for the encrypted 'q' param
    // We map back to checkIn/checkOut for internal consistency with HeroBanner
    const listingQuery = {
      lat: coordinates.lat,
      long: coordinates.lng,
      checkIn: startDate,
      checkOut: endDate,
      destination: destination, // Save destination name for UI
      guests: guests.adults + guests.children, // Save total guests
    };

    const encryptedData = btoa(JSON.stringify(listingQuery));

    // Reset page to 0 and push
    setPage(0);
    router.push(`/listing?q=${encryptedData}`);
  };

  // --- 5. HANDLE FILTER APPLY ---
  // Pass this function to your FilterModal component
  const applyFilters = (newFilters: any) => {
    setFilters({ ...filters, ...newFilters });
    setIsFilterOpen(false);
    // Reset list and re-fetch with new filters
    setPage(0);
    setProperties([]);
    setHasMore(true);

    // Trigger fetch with current loc/dates + new filters (implicitly used in fetchProperties)
    const currentData = {
      lat: coordinates.lat,
      long: coordinates.lng,
      checkIn: dates.checkIn,
      checkOut: dates.checkOut,
    };
    fetchProperties(0, currentData, false);
  };

  // ... (handlePlaceSelect, handleDateSelect, clickOutside logic unchanged)
  const handlePlaceSelect = (place: google.maps.places.PlaceResult) => {
    setDestination(place.formatted_address || "");
    if (place.geometry && place.geometry.location) {
      setCoordinates({
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      });
    }
  };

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

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        filterRef.current &&
        !filterRef.current.contains(target) &&
        !(target as Element).closest(".filter-button")
      ) {
        setIsFilterOpen(false);
      }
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
              {/* ... (Same Search Inputs) ... */}
              <div className="flex flex-col sm:flex-row flex-1 items-center border-0 sm:border sm:border-color rounded-[69px] min-h-[56px] pe-2 space-y-4 sm:space-y-0 relative">
                <div className="flex flex-1 w-full flex-col sm:flex-row items-center px-0 sm:px-4 space-y-4 sm:space-y-0">
                  {/* Location */}
                  <div className="location w-full">
                    <GooglePlacesInput
                      value={destination}
                      onChange={(val) => setDestination(val)}
                      onSelect={handlePlaceSelect}
                      placeholder="Location"
                      className="border-0"
                    />
                  </div>
                  <span className="border-l-1 border-color h-[22px] hidden sm:inline-block"></span>

                  {/* Dates */}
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
                        setShowGuests(false);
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

                  {/* Guests */}
                  <div className="person w-full relative">
                    <div
                      className="w-full h-[56px] rounded-[9px] p-4 border border-color sm:border-0 focus:outline-0 flex items-center cursor-pointer whitespace-nowrap"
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

                <div className="w-full sm:w-auto">
                  <button
                    onClick={handleSearch}
                    className="flex justify-center items-center w-full h-[56px] gap-2 sm:gap-0 sm:w-[32px] sm:h-[32px] bg-[#073A56] rounded-full transition-transform active:scale-95"
                  >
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
                  <Image
                    src="/filter-icon.svg"
                    alt="Icon"
                    width={15}
                    height={14}
                  />
                  <span className="ml-2">Filter</span>
                </button>
              </div>
            </div>

            {/* LISTING GRID WITH INFINITE SCROLL */}
            <section>
              <div className="relative">
                {isLoadingInitial ? (
                  <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                    {[...Array(4)].map((_, i) => (
                      <PropertySkeleton key={`init-skeleton-${i}`} />
                    ))}
                  </div>
                ) : properties.length === 0 ? (
                  <div className="text-center py-20 text-gray-500">
                    No properties found matching your search.
                  </div>
                ) : (
                  <InfiniteScroll
                    dataLength={properties.length}
                    next={fetchMoreData}
                    hasMore={hasMore}
                    loader={
                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-5 overflow-hidden">
                        <PropertySkeleton />
                        <PropertySkeleton />
                      </div>
                    }
                    className="overflow-hidden"
                  >
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                      {properties.map((property, index) => {
                        const rawImage = property?.photos?.[0]?.url;
                        const validImage =
                          rawImage && !rawImage.includes("example.com")
                            ? rawImage
                            : "/product.png";

                        return (
                          <div
                            key={index}
                            className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden"
                          >
                            <div className="relative">
                              <button
                                className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px] border-0 outline-0 z-10"
                                aria-label="Wishlist"
                              />
                              <Image
                                src={validImage}
                                alt={property.title}
                                width={305}
                                height={220}
                                className="w-full h-[220px] object-cover"
                              />
                            </div>
                            <div className="p-4">
                              <div className="space-y-2">
                                <Link
                                  href={`/details/${property._id}`}
                                  className="text-base font-semibold block cursor-pointer hover:underline"
                                >
                                  {property.title}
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
                                  <span className="text-sm text-gray-600">
                                    {property.rating > 0
                                      ? property.rating
                                      : "New"}{" "}
                                    ({property.reviewCount})
                                  </span>
                                </p>
                              </div>
                              <div className="flex justify-between mt-6">
                                <p className="primary-text-color">
                                  <strong>${property.basePrice}</strong>/night
                                </p>
                                <Link
                                  className="flex gap-1.5 items-center"
                                  href={`/details/${property._id}`}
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
                        );
                      })}
                    </div>
                  </InfiniteScroll>
                )}
              </div>
            </section>

            {/* Filter Modal */}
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
                {/* Pass applyFilters to your FilterModal if it supports it */}
                <FilterModal onApply={applyFilters} />
              </div>
            </div>
            {isFilterOpen && (
              <div className="fixed inset-0 bg-black opacity-30 z-[90]"></div>
            )}
          </div>

          {/* Map Side Section */}
          <div className="flex-1 relative hidden lg:block">
            <div className="sticky top-[110px] rounded-[32px] overflow-hidden mt-6 border-0 h-[78vh] z-0">
              <iframe
                className="border-0 w-full h-full"
                src={`https://maps.google.com/maps?q=${coordinates.lat},${coordinates.lng}&z=12&output=embed`}
                title="Property Map"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listing;
