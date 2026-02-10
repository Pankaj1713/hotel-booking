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
import CommonMap from "@/components/ui/Map/CommonMap";
import { pluralize } from "@/utils/utils";
import { getAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";

// --- TYPES ---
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
  location: {
    type: string;
    coordinates: [number, number];
  };
}

interface FilterState {
  placeType?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  beds?: number;
  bathrooms?: number;
  amenities?: string[];
  isAllowPets?: boolean;
  isSmoking?: boolean;
  isInfant?: boolean;
  isInstant?: boolean;
  isSelfCheckIn?: boolean;
  isFreeCancellation?: boolean;
}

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

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);
  const [showCalendar, setShowCalendar] = useState<
    "checkin" | "checkout" | null
  >(null);
  const [showGuests, setShowGuests] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const [destination, setDestination] = useState("");
  const [coordinates, setCoordinates] = useState({ lat: 0, lng: 0 });
  const [dates, setDates] = useState<{
    checkIn: Date | null;
    checkOut: Date | null;
  }>({
    checkIn: null,
    checkOut: null,
  });
  const [guests, setGuests] = useState({ adults: 1, children: 0 });

  const [filters, setFilters] = useState<FilterState>({});

  const [properties, setProperties] = useState<Property[]>([]);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);

  const formatDate = (d: Date | null) => (d ? moment(d).format("MMM DD") : "");

  useEffect(() => {
    const encodedData = searchParams.get("q");
    if (encodedData) {
      try {
        const decodedString = atob(encodedData);
        const data = JSON.parse(decodedString);

        setCoordinates({
          lat: parseFloat(data.lat || "0"),
          lng: parseFloat(data.long || "0"),
        });

        const checkInVal = data.checkIn ? new Date(data.checkIn) : null;
        const checkOutVal = data.checkOut ? new Date(data.checkOut) : null;
        setDates({ checkIn: checkInVal, checkOut: checkOutVal });

        if (data.guests) {
          setGuests({ adults: parseInt(data.guests), children: 0 });
        }

        resetAndFetch(data);
      } catch (error) {
        console.error("Failed to decode search params:", error);
        setIsLoadingInitial(false);
      }
    } else {
      resetAndFetch({ lat: 0, long: 0 });
    }
  }, [searchParams]);

  const resetAndFetch = (data: any) => {
    setProperties([]);
    setPage(0);
    setHasMore(true);
    fetchProperties(0, data, false);
  };

  const fetchProperties = async (
    pageParam: number,
    overrideData: any,
    isLoadMore: boolean,
    filterOverride?: FilterState
  ) => {
    if (!isLoadMore) setIsLoadingInitial(true);

    try {
      const lat = overrideData?.lat ?? coordinates.lat;
      const long = overrideData?.long ?? coordinates.lng;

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

      const totalGuests = guests.adults + guests.children || 1;

      const activeFilters = filterOverride || filters;

      const queryObj: any = {
        lat: lat,
        long: long,
        startDate: startDate,
        endDate: endDate,
        page: pageParam,
        limit: 10,
        guests: totalGuests,

        placeType: activeFilters.placeType,
        minPrice: activeFilters.minPrice,
        maxPrice: activeFilters.maxPrice,
        bedrooms: activeFilters.bedrooms,
        beds: activeFilters.beds,
        bathrooms: activeFilters.bathrooms,

        isAllowPets: activeFilters.isAllowPets,
        isSmoking: activeFilters.isSmoking,
        isInfant: activeFilters.isInfant,
        isInstant: activeFilters.isInstant,
        isSelfCheckIn: activeFilters.isSelfCheckIn,
        isFreeCancellation: activeFilters.isFreeCancellation,
      };

      if (
        Array.isArray(activeFilters.amenities) &&
        activeFilters.amenities.length > 0
      ) {
        queryObj.amenities = activeFilters.amenities;
      }

      const cleanQuery = Object.fromEntries(
        Object.entries(queryObj).filter(
          ([_, v]) => v !== "" && v !== null && v !== undefined
        )
      );

      const params = new URLSearchParams();

      Object.entries(cleanQuery).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((v) => {
            params.append(`${key}[]`, String(v));
          });
        } else {
          params.append(key, String(value));
        }
      });

      const queryString = params.toString();

      const response = await getAPI(`${APIS.HOME_SEARCH}?${queryString}`);

      if (response?.data?.properties) {
        const newProperties = response.data.properties;
        if (isLoadMore) {
          setProperties((prev) => [...prev, ...newProperties]);
        } else {
          setProperties(newProperties);
        }
        if (newProperties.length < 10) {
          setHasMore(false);
        }
      } else {
        setHasMore(false);
        if (!isLoadMore) setProperties([]);
      }
    } catch (error) {
      console.error("Failed to fetch properties:", error);
      setHasMore(false);
    } finally {
      setIsLoadingInitial(false);
    }
  };

  const fetchMoreData = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    const currentData = {
      lat: coordinates.lat,
      long: coordinates.lng,
      checkIn: dates.checkIn,
      checkOut: dates.checkOut,
    };
    fetchProperties(nextPage, currentData, true);
  };

  const handleSearch = () => {
    const startDate = dates.checkIn
      ? moment(dates.checkIn).format("YYYY-MM-DD")
      : "";
    const endDate = dates.checkOut
      ? moment(dates.checkOut).format("YYYY-MM-DD")
      : "";

    const listingQuery = {
      lat: coordinates.lat,
      long: coordinates.lng,
      checkIn: startDate,
      checkOut: endDate,
      destination: destination,
      guests: guests.adults + guests.children,
    };

    const encryptedData = btoa(JSON.stringify(listingQuery));
    setPage(0);
    router.push(`/listing?q=${encryptedData}`);
  };

  const applyFilters = (newFilters: any) => {
    const mergedFilters = { ...filters, ...newFilters };

    setFilters(mergedFilters);
    setIsFilterOpen(false);

    setPage(0);
    setProperties([]);
    setHasMore(true);

    const currentData = {
      lat: coordinates.lat,
      long: coordinates.lng,
      checkIn: dates.checkIn,
      checkOut: dates.checkOut,
    };

    fetchProperties(0, currentData, false, mergedFilters);
  };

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
      <div className="container mx-auto mb-20 px-4">
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-3 mt-8 mb-7 search-area-container">
              <div className="flex flex-col sm:flex-row flex-1 items-center border-0 sm:border sm:border-color rounded-[69px] min-h-[56px] pe-2 space-y-4 sm:space-y-0 relative">
                <div className="flex flex-1 w-full flex-col sm:flex-row items-center px-0 sm:px-4 space-y-4 sm:space-y-0">
                  <div className="location w-full sm:flex-[2]">
                    <GooglePlacesInput
                      value={destination}
                      onChange={(val) => setDestination(val)}
                      onSelect={handlePlaceSelect}
                      placeholder="Location"
                      className="md:border-0 border-color"
                    />
                  </div>
                  <span className="border-l-1 border-color h-[22px] hidden sm:inline-block"></span>
                  <div className="dates w-full relative sm:flex-[1]">
                    <input
                      className="w-full h-[56px] p-2 rounded-[9px] border border-color sm:border-0 focus:outline-0 cursor-pointer"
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
                  <div className="person w-full relative sm:flex-0">
                    <div
                      className="w-full h-[56px] rounded-[9px] p-2 border border-color sm:border-0 focus:outline-0 flex items-center cursor-pointer whitespace-nowrap"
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
              <div>
                <button
                  className="filter-button flex w-full justify-center items-center p-4 gap-2 text-base text-[#073A56] h-[56px] rounded-[9px] border border-[#073A56] cursor-pointer transition-colors duration-300 hover:bg-gray-100"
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
                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-5">
                        <PropertySkeleton />
                        <PropertySkeleton />
                      </div>
                    }
                  >
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                      {properties.map((property, index) => {
                        const validImage =
                          property?.photos?.[0]?.url &&
                          !property.photos[0].url.includes("example.com")
                            ? property.photos[0].url
                            : "/product.png";
                        return (
                          <div
                            key={index}
                            className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden"
                            onMouseEnter={() => setHoveredId(property._id)}
                            onMouseLeave={() => setHoveredId(null)}
                          >
                            <div className="relative">
                              <button
                                className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px] border-0 outline-0"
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
                <FilterModal onApply={applyFilters} />
              </div>
            </div>
            {isFilterOpen && (
              <div className="fixed inset-0 bg-black opacity-30 z-[90]"></div>
            )}
          </div>

          <div className="flex-1 relative hidden lg:block">
            <div className="sticky top-[110px] rounded-[32px] overflow-hidden mt-6 border-0 h-[78vh] z-0 shadow-lg bg-white">
              <CommonMap
                properties={properties}
                center={coordinates}
                hoveredId={hoveredId}
                setHoveredId={setHoveredId}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listing;
