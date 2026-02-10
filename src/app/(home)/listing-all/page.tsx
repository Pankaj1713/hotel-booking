"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import moment from "moment";
import { useRouter, useSearchParams } from "next/navigation";
import InfiniteScroll from "react-infinite-scroll-component";

// Components
import FilterModal from "@/components/modal/filter";
import Calendar from "@/components/ui/Calendar";
import CounterRow from "@/components/ui/CounterRow";
import GooglePlacesInput from "@/components/ui/GooglePlacesInput";
import { pluralize } from "@/utils/utils";
import { getAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";

// --- Skeleton Component ---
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

const ListingAll = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // --- Search & UI States ---
  const [showCalendar, setShowCalendar] = useState<
    "checkin" | "checkout" | null
  >(null);
  const [showGuests, setShowGuests] = useState(false);
  const [destination, setDestination] = useState("");
  const [coordinates, setCoordinates] = useState({ lat: 0, lng: 0 });

  // --- AUTO SELECT TODAY & TOMORROW ---
  const [dates, setDates] = useState<{
    checkIn: Date | null;
    checkOut: Date | null;
  }>(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    return { checkIn: today, checkOut: tomorrow };
  });

  const [guests, setGuests] = useState({ adults: 1, children: 0 });
  const [filters, setFilters] = useState<any>({});

  // --- Data States ---
  const [properties, setProperties] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);

  const formatDateLabel = (d: Date | null) =>
    d ? moment(d).format("MMM DD") : "";

  // Initial Data Fetch
  useEffect(() => {
    const encodedData = searchParams.get("q");
    if (encodedData) {
      try {
        const decodedString = atob(encodedData);
        const data = JSON.parse(decodedString);
        setDestination(data.destination || "");
        setCoordinates({
          lat: parseFloat(data.lat || "0"),
          lng: parseFloat(data.long || "0"),
        });

        const checkInVal = data.checkIn
          ? new Date(data.checkIn)
          : dates.checkIn;
        const checkOutVal = data.checkOut
          ? new Date(data.checkOut)
          : dates.checkOut;

        setDates({ checkIn: checkInVal, checkOut: checkOutVal });
        if (data.guests)
          setGuests({ adults: parseInt(data.guests), children: 0 });

        fetchProperties(
          0,
          { ...data, checkIn: checkInVal, checkOut: checkOutVal },
          false
        );
      } catch (error) {
        fetchProperties(0, {}, false);
      }
    } else {
      fetchProperties(0, {}, false);
    }
  }, [searchParams]);

  const fetchProperties = async (
    pageParam: number,
    overrideData: any,
    isLoadMore: boolean,
    filterOverride?: any
  ) => {
    if (!isLoadMore) setIsLoadingInitial(true);
    try {
      const activeFilters = filterOverride || filters;
      const lat = overrideData?.lat ?? coordinates.lat;
      const long = overrideData?.long ?? coordinates.lng;

      // Fallback to state dates if overrideData doesn't have them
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

      const queryObj: any = {
        lat,
        long,
        startDate,
        endDate,
        page: pageParam,
        limit: 10,
        guests: (overrideData?.guests ?? guests.adults + guests.children) || 1,
        ...activeFilters,
      };

      const params = new URLSearchParams();
      Object.entries(queryObj).forEach(([key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
          if (Array.isArray(value))
            value.forEach((v) => params.append(`${key}[]`, String(v)));
          else params.append(key, String(value));
        }
      });

      const response = await getAPI(`${APIS.HOME_SEARCH}?${params.toString()}`);
      if (response?.data?.properties) {
        const newProperties = response.data.properties;
        setProperties((prev) =>
          isLoadMore ? [...prev, ...newProperties] : newProperties
        );
        setHasMore(newProperties.length === 10);
      } else {
        if (!isLoadMore) setProperties([]);
        setHasMore(false);
      }
    } catch (error) {
      setHasMore(false);
    } finally {
      setIsLoadingInitial(false);
    }
  };

  const fetchMoreData = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchProperties(nextPage, null, true);
  };

  const handleSearch = () => {
    if (!dates.checkIn || !dates.checkOut) {
      alert("Please select both Check-in and Check-out dates.");
      setShowCalendar("checkin");
      return;
    }

    const listingQuery = {
      lat: coordinates.lat,
      long: coordinates.lng,
      checkIn: moment(dates.checkIn).format("YYYY-MM-DD"),
      checkOut: moment(dates.checkOut).format("YYYY-MM-DD"),
      destination: destination,
      guests: guests.adults + guests.children,
    };

    const encryptedData = btoa(JSON.stringify(listingQuery));
    setPage(0);
    router.push(`/listing-all?q=${encryptedData}`);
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

  const applyFilters = (newFilters: any) => {
    setFilters(newFilters);
    setIsFilterOpen(false);
    setPage(0);
    fetchProperties(0, null, false, newFilters);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        filterRef.current &&
        !filterRef.current.contains(target) &&
        !(target as Element).closest(".filter-button")
      )
        setIsFilterOpen(false);
      if (!(target as Element).closest(".search-area-container")) {
        setShowCalendar(null);
        setShowGuests(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="container mx-auto mb-20 px-4">
      {/* --- SEARCH AREA --- */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8 mb-7 search-area-container">
        <div className="flex flex-col sm:flex-row flex-1 items-center border-0 sm:border sm:border-color rounded-[69px] min-h-[56px] pe-2 relative">
          <div className="flex flex-1 w-full flex-col sm:flex-row items-center px-0 sm:px-4">
            {/* Location */}
            <div className="location w-full sm:flex-[2]">
              <GooglePlacesInput
                value={destination}
                onChange={setDestination}
                onSelect={(place) => {
                  setDestination(place.formatted_address || "");
                  if (place.geometry?.location)
                    setCoordinates({
                      lat: place.geometry.location.lat(),
                      lng: place.geometry.location.lng(),
                    });
                }}
                placeholder="Location"
                className="md:border-0 border-color"
              />
            </div>

            <span className="border-l-1 border-color h-[22px] hidden sm:inline-block"></span>

            {/* Dates (Showing Auto-selected dates) */}
            <div className="dates w-full relative sm:flex-[1.5]">
              <input
                className="w-full h-[56px] p-4 rounded-[9px] border border-color sm:border-0 focus:outline-0 cursor-pointer text-sm text-black"
                readOnly
                placeholder="Add dates (Mandatory)"
                value={
                  dates.checkIn
                    ? `${formatDateLabel(dates.checkIn)} ${
                        dates.checkOut
                          ? `- ${formatDateLabel(dates.checkOut)}`
                          : "- Select Checkout"
                      }`
                    : ""
                }
                onClick={() => {
                  setShowGuests(false);
                  setShowCalendar("checkin");
                }}
              />
              {showCalendar && (
                <div className="absolute top-[60px] left-0 z-[60] mt-2 bg-white shadow-2xl rounded-2xl border border-color min-w-[300px] sm:min-w-[600px] overflow-hidden">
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
            <div className="person w-full relative sm:flex-1">
              <div
                className="w-full h-[56px] rounded-[9px] p-4 border border-color sm:border-0 focus:outline-0 flex items-center cursor-pointer text-sm"
                onClick={() => {
                  setShowCalendar(null);
                  setShowGuests(!showGuests);
                }}
              >
                {pluralize(guests.adults + guests.children, "Guest")}
              </div>
              {showGuests && (
                <div className="absolute top-[60px] right-0 z-[60] mt-2 bg-white shadow-2xl rounded-2xl p-6 border border-color w-[280px]">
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
                    onChange={(v) => setGuests({ ...guests, children: v })}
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

          <button
            onClick={handleSearch}
            className="flex justify-center items-center w-full sm:w-[32px] h-[56px] sm:h-[32px] bg-[#073A56] rounded-full transition-transform active:scale-95"
          >
            <Image src="/search-icon.svg" alt="Search" width={16} height={16} />
            <span className="text-white text-base block sm:hidden ml-2">
              Search
            </span>
          </button>
        </div>

        <button
          className="filter-button flex justify-center items-center p-4 gap-2 text-base text-[#073A56] h-[56px] rounded-[9px] border border-[#073A56] hover:bg-gray-50"
          onClick={() => setIsFilterOpen(true)}
        >
          <Image src="/filter-icon.svg" alt="Filter" width={15} height={14} />
          <span>Filter</span>
        </button>
      </div>

      {/* Grid and Sidebar remain the same... */}
      <section>
        {isLoadingInitial ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <PropertySkeleton key={i} />
            ))}
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            No properties found.
          </div>
        ) : (
          <InfiniteScroll
            dataLength={properties.length}
            next={fetchMoreData}
            hasMore={hasMore}
            loader={
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-5">
                <PropertySkeleton />
              </div>
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {properties.map((property) => (
                <div
                  key={property._id}
                  className="card rounded-[16px] border border-color transition-all hover:shadow-xl overflow-hidden group"
                >
                  <div className="relative">
                    <button className="z-10 w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat border-0" />
                    <Image
                      src={
                        property?.photos?.[0]?.url &&
                        !property.photos[0].url.includes("example.com")
                          ? property.photos[0].url
                          : "/product.png"
                      }
                      alt={property.title}
                      width={305}
                      height={220}
                      className="w-full h-[220px] object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <Link
                      href={`/details/${property._id}`}
                      className="text-base font-semibold block truncate hover:text-[#073A56] mb-2"
                    >
                      {property.title}
                    </Link>
                    <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-4">
                      <Image
                        src="/star-icon.svg"
                        alt="Star"
                        width={14}
                        height={14}
                      />
                      <span>
                        {property.rating || "New"} ({property.reviewCount})
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <p className="text-[#073A56]">
                        <strong>${property.basePrice}</strong>/night
                      </p>
                      <Link
                        className="underline text-sm font-medium"
                        href={`/details/${property._id}`}
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </InfiniteScroll>
        )}
      </section>

      {/* Filter Sidebar */}
      <div
        ref={filterRef}
        className={`fixed top-0 right-0 h-full w-full sm:w-[630px] bg-white shadow-2xl z-[100] transform transition-transform duration-500 ${
          isFilterOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-6 flex justify-between items-center border-b">
          <h4 className="text-[24px] font-semibold">Filter</h4>
          <button
            onClick={() => setIsFilterOpen(false)}
            className="w-[30px] h-[30px] bg-[#D60012] flex items-center justify-center rounded-full"
          >
            <Image src="/cross-icon.svg" alt="Close" width={12} height={12} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto h-[calc(100vh-85px)]">
          <FilterModal onApply={applyFilters} />
        </div>
      </div>
      {isFilterOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-[90]"
          onClick={() => setIsFilterOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default ListingAll;
