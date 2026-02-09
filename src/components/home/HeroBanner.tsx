"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect, useCallback } from "react";
import { format } from "date-fns";
import Calendar from "../ui/Calendar";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "../ui/Button";
import GooglePlacesInput from "../ui/GooglePlacesInput";
import CounterRow from "../ui/CounterRow";
import { pluralize } from "@/utils/utils";
import { getAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import moment from "moment";

const HeroBanner = () => {
  const [showCalendar, setShowCalendar] = useState<
    "checkin" | "checkout" | null
  >(null);
  const [showGuests, setShowGuests] = useState(false);

  // State for Destination & Coordinates
  const [destination, setDestination] = useState("");
  const [coordinates, setCoordinates] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  const [isCompact, setIsCompact] = useState(false);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const [dates, setDates] = useState<{
    checkIn: Date | null;
    checkOut: Date | null;
  }>(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    return {
      checkIn: today,
      checkOut: tomorrow,
    };
  });

  const [guests, setGuests] = useState({
    adults: 1,
    children: 0,
  });

  const router = useRouter();
  // ... refs ...
  const checkInRef = useRef<HTMLDivElement>(null);
  const checkOutRef = useRef<HTMLDivElement>(null);
  const guestsRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const checkInCalendarRef = useRef<HTMLDivElement>(null);
  const checkOutCalendarRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const SHRINK_START = 300;
  const SHRINK_END = 480;
  const scale = useTransform(scrollY, [SHRINK_START, SHRINK_END], [1, 0.85]);
  const translateY = useTransform(
    scrollY,
    [SHRINK_START, SHRINK_END],
    [0, -20]
  );
  const animatedScale = isMobile ? 1 : scale;
  const animatedY = isMobile ? 0 : translateY;

  const formatDate = (d: Date | null) => (d ? format(d, "MMM dd") : "");

  const handleDateSelect = useCallback(
    (date: Date) => {
      let { checkIn, checkOut } = dates;
      if (checkIn && checkOut) {
        setDates({ checkIn: date, checkOut: null });
        return;
      }
      if (!checkIn) {
        setDates({ checkIn: date, checkOut: null });
        return;
      }
      if (date < checkIn) {
        setDates({ checkIn: date, checkOut: null });
        return;
      }
      setDates({ checkIn, checkOut: date });
    },
    [dates]
  );

  // ... scroll and click outside effects ...
  useEffect(() => {
    const handleScroll = () => {
      // ... (same as before)
      const triggerPoint = 50;
      if (window.scrollY > triggerPoint && !isCompact) {
        setIsCompact(true);
      } else if (window.scrollY <= triggerPoint && isCompact) {
        setIsCompact(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isCompact]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      const clickedInsideCheckIn = checkInCalendarRef.current?.contains(target);
      const clickedInsideCheckOut =
        checkOutCalendarRef.current?.contains(target);
      const clickedCheckInButton = checkInRef.current?.contains(target);
      const clickedCheckOutButton = checkOutRef.current?.contains(target);
      const clickedInsideGuests = guestsRef.current?.contains(target);
      const clickedGuestsButton =
        guestsRef.current?.parentElement?.contains(target);

      if (
        showCalendar &&
        !clickedInsideCheckIn &&
        !clickedInsideCheckOut &&
        !clickedCheckInButton &&
        !clickedCheckOutButton
      ) {
        setShowCalendar(null);
      }
      if (showGuests && !clickedInsideGuests && !clickedGuestsButton) {
        setShowGuests(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [showCalendar, showGuests]);

  const handlePlaceSelect = (place: google.maps.places.PlaceResult) => {
    setDestination(place.formatted_address || "");
    if (place.geometry && place.geometry.location) {
      setCoordinates({
        lat: place.geometry.location.lat(),
        lng: place.geometry.location.lng(),
      });
    }
  };

  const handleSearch = async () => {
    if (!coordinates && destination) {
    }

    const startDate = dates.checkIn
      ? moment(dates.checkIn).format("YYYY-MM-DD")
      : "";
    const endDate = dates.checkOut
      ? moment(dates.checkOut).format("YYYY-MM-DD")
      : "";

    const payload = {
      lat: coordinates?.lat || 0,
      long: coordinates?.lng || 0,
      startDate: startDate,
      endDate: endDate,
      guests: guests.adults + guests.children,
      page: 0,
      limit: 10,
    };

    try {
      const queryParams = new URLSearchParams(payload as any).toString();

      await getAPI(`${APIS.HOME_SEARCH}?${queryParams}`);

      const listingQuery = {
        lat: payload.lat,
        long: payload.long,
        checkIn: startDate,
        checkOut: endDate,
      };

      const encryptedData = btoa(JSON.stringify(listingQuery));
      router.push(`/listing?q=${encryptedData}`);
    } catch (error) {
      console.error("Search failed", error);
    }
  };

  return (
    <>
      <section className="relative" ref={sectionRef}>
        <Image
          src="/hero-banner.png"
          alt="Hero Banner"
          width={1920}
          height={800}
          priority
          className="w-full h-[508px] object-cover rounded-bl-[30px] rounded-br-[30px]"
        />
        <div className="absolute left-0 right-0 top-60 z-10 px-8 text-center">
          <h2 className="text-white text-[44px] font-bold">
            Stay the Way You Imagine
          </h2>
        </div>
      </section>

      <motion.div
        style={{ scale: animatedScale, y: animatedY }}
        className="relative bg-white rounded-[16px] p-[20px] shadow-lg max-w-[1165px] mx-8 xl:mx-auto md:sticky md:top-[120px] z-40 origin-top"
      >
        <div className="flex flex-col sm:flex-row gap-[10px]">
          {/* DESTINATION */}
          <div className="relative w-full sm:w-[281px]">
            <GooglePlacesInput
              value={destination}
              onChange={(v) => {
                setDestination(v);
                // Reset coords if user types manually to force selection
                // setCoordinates(null);
              }}
              onSelect={handlePlaceSelect} // Pass the new handler
            />
            <Image
              src="/location-icon.svg"
              width={14}
              height={20}
              className="absolute top-5 right-5"
              alt=""
            />
          </div>

          {/* CHECK-IN BUTTON */}
          <div ref={checkInRef} className="relative w-full sm:w-[181px]">
            {/* ... CheckIn Button Code ... */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowGuests(false);
                setShowCalendar(showCalendar === "checkin" ? null : "checkin");
              }}
              className="rounded-[9px] border h-[60px] px-[16px] w-full flex justify-between items-center"
            >
              <div className="flex flex-col items-start">
                <span className="text-xs text-gray-500 font-medium">
                  Check-in
                </span>
                <span>
                  {dates.checkIn ? formatDate(dates.checkIn) : "Add Date"}
                </span>
              </div>
              <Image src="/calender-icon.svg" width={21} height={21} alt="" />
            </button>
          </div>

          {/* CHECK-OUT BUTTON */}
          <div ref={checkOutRef} className="relative w-full sm:w-[181px]">
            {/* ... CheckOut Button Code ... */}
            <button
              onClick={() => {
                setShowGuests(false);
                setShowCalendar(
                  showCalendar === "checkout" ? null : "checkout"
                );
              }}
              className="rounded-[9px] border h-[60px] px-[16px] w-full flex justify-between items-center"
            >
              <div className="flex flex-col items-start">
                <span className="text-xs text-gray-500 font-medium">
                  Check-out
                </span>
                <span>
                  {dates.checkOut ? formatDate(dates.checkOut) : "Add Date"}
                </span>
              </div>
              <Image src="/calender-icon.svg" width={21} height={21} alt="" />
            </button>
          </div>

          {/* GUESTS FIELD */}
          <div className="relative w-full sm:w-[241px]">
            {/* ... Guests Input & Dropdown Code ... */}
            <div
              className="rounded-[9px] border h-[60px] px-[16px] w-full flex justify-between items-center cursor-pointer relative"
              onClick={(e) => {
                e.stopPropagation();
                setShowCalendar(null);
                setShowGuests(!showGuests);
              }}
            >
              <div className="flex flex-col items-start">
                <span className="text-xs text-gray-500 font-medium">
                  Guests
                </span>
                <span>
                  {`${pluralize(guests.adults, "Adult")}, ${pluralize(
                    guests.children,
                    "Child"
                  )}`}
                </span>
              </div>
              <Image
                src="/user-icon.svg"
                width={14}
                height={20}
                className="ml-2"
                alt=""
              />
            </div>

            {showGuests && (
              <div
                ref={guestsRef}
                className="absolute top-full md:mt-10 mt-2 left-0 bg-white rounded-[16px] shadow-xl p-4 w-[300px] z-50 border border-gray-100"
              >
                <h3 className="text-lg font-bold mb-4">Guests</h3>
                <CounterRow
                  label="Adults"
                  subLabel="Ages 18+"
                  value={guests.adults}
                  min={1}
                  onChange={(v) => setGuests({ ...guests, adults: v })}
                />
                <CounterRow
                  label="Children"
                  subLabel="Ages 2–12"
                  value={guests.children}
                  min={0}
                  onChange={(v) => setGuests({ ...guests, children: v })}
                />
                <Button
                  onClick={() => setShowGuests(false)}
                  className="w-full mt-4"
                >
                  Done
                </Button>
              </div>
            )}
          </div>

          <Button onClick={handleSearch} className="primary-btn h-[60px]">
            <Image src="/search-icon.svg" width={16} height={16} alt="" />
            <span className="ml-2">Search</span>
          </Button>
        </div>

        {/* FULL WIDTH CALENDAR DROP-DOWN */}
        {showCalendar && (
          <div
            ref={
              showCalendar === "checkin"
                ? checkInCalendarRef
                : checkOutCalendarRef
            }
            className="absolute left-0 right-0 md:mt-10 mt-2 bg-white rounded-[20px] shadow-2xl z-50 overflow-hidden"
          >
            <Calendar
              checkIn={dates.checkIn}
              checkOut={dates.checkOut}
              onDateSelect={(d) => handleDateSelect(d)}
            />
          </div>
        )}
      </motion.div>
    </>
  );
};

export default HeroBanner;
