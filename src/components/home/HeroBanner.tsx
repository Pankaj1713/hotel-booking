"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect, useCallback } from "react";
import { format } from "date-fns";
import Calendar from "../ui/Calendar";
import { motion, useScroll, useTransform } from "framer-motion";
import Button from "../ui/Button";
import GooglePlacesInput from "../ui/GooglePlacesInput";

const HeroBanner = () => {
  const [showCalendar, setShowCalendar] = useState<
    "checkin" | "checkout" | null
  >(null);
  const [showGuests, setShowGuests] = useState(false);
  const [destination, setDestination] = useState("");
  const [isCompact, setIsCompact] = useState(false);

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  const [dates, setDates] = useState({
    checkIn: null as Date | null,
    checkOut: null as Date | null,
  });

  const [guests, setGuests] = useState({
    rooms: 1,
    adults: 1,
    children: 0,
  });

  const router = useRouter();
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

      if (!checkIn || (checkIn && checkOut)) {
        setDates({ checkIn: date, checkOut: null });
        return false;
      }

      if (date < checkIn) {
        setDates({ checkIn: date, checkOut: null });
        return false;
      }

      setDates({ checkIn, checkOut: date });
      return true;
    },
    [dates]
  );

  useEffect(() => {
    const handleScroll = () => {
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

      const clickedInsideCheckIn =
        checkInCalendarRef.current &&
        checkInCalendarRef.current.contains(target);

      const clickedInsideCheckOut =
        checkOutCalendarRef.current &&
        checkOutCalendarRef.current.contains(target);

      const clickedCheckInButton = checkInRef.current?.contains(target);
      const clickedCheckOutButton = checkOutRef.current?.contains(target);

      const clickedInsideGuests =
        guestsRef.current && guestsRef.current.contains(target);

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

  const handleSearch = () => {
    const query = {
      destination,
      checkIn: dates.checkIn ? dates.checkIn.toISOString() : "",
      checkOut: dates.checkOut ? dates.checkOut.toISOString() : "",
      rooms: guests.rooms,
      adults: guests.adults,
      children: guests.children,
    };

    const params = new URLSearchParams(query as any).toString();

    router.push(`/listing?${params}`);
  };

  const CounterRow = ({
    label,
    value,
    min,
    subLabel,
    onChange,
  }: {
    label: string;
    value: number;
    min: number;
    subLabel?: string;
    onChange: (v: number) => void;
  }) => (
    <div className="flex justify-between items-center py-3">
      <div className="flex flex-col">
        <span className="font-semibold text-base">{label}</span>
        {subLabel && <span className="text-sm text-gray-500">{subLabel}</span>}
      </div>

      <div className="flex items-center gap-3">
        <button
          disabled={value === min}
          className="w-8 h-8 border rounded-full text-lg disabled:opacity-40"
          onClick={() => onChange(value - 1)}
        >
          −
        </button>
        <span className="w-6 text-center">{value}</span>
        <button
          className="w-8 h-8 border rounded-full text-lg"
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );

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
        style={{
          scale: animatedScale,
          y: animatedY,
        }}
        className="bg-white rounded-[16px] p-[20px] shadow-lg max-w-[1165px] mx-8 xl:mx-auto md:sticky md:top-[120px] z-40 origin-top
"
      >
        <div className="flex flex-col sm:flex-row gap-[10px]">
          <div className="relative w-full sm:w-[281px]">
            <GooglePlacesInput
              value={destination}
              onChange={(v) => setDestination(v)}
              onSelect={(place) => {
                setDestination(place.formatted_address || "");
                console.log("Selected place:", place);
              }}
            />

            <Image
              src="/location-icon.svg"
              width={14}
              height={20}
              className="absolute top-5 right-5"
              alt=""
            />
          </div>

          <div ref={checkInRef} className="relative w-full sm:w-[181px]">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowGuests(false);
                setShowCalendar(showCalendar === "checkin" ? null : "checkin");
              }}
              className="rounded-[9px] border h-[60px] px-[16px] w-full flex justify-between items-center"
            >
              <span>
                {dates.checkIn ? formatDate(dates.checkIn) : "Check-in"}
              </span>
              <Image src="/calender-icon.svg" width={21} height={21} alt="" />
            </button>

            {showCalendar === "checkin" && (
              <div
                ref={checkInCalendarRef}
                className="absolute left-1/2 -translate-x-1/2 mt-10 bg-white rounded-[20px] shadow-xl w-[90vw] max-w-[700px] z-50"
              >
                <Calendar
                  checkIn={dates.checkIn}
                  checkOut={dates.checkOut}
                  onDateSelect={(d) => handleDateSelect(d)}
                />
              </div>
            )}
          </div>

          <div ref={checkOutRef} className="relative w-full sm:w-[181px]">
            <button
              onClick={() => {
                setShowGuests(false);
                setShowCalendar(
                  showCalendar === "checkout" ? null : "checkout"
                );
              }}
              className="rounded-[9px] border h-[60px] px-[16px] w-full flex justify-between items-center"
            >
              <span>
                {dates.checkOut ? formatDate(dates.checkOut) : "Check-out"}
              </span>
              <Image src="/calender-icon.svg" width={21} height={21} alt="" />
            </button>

            {showCalendar === "checkout" && (
              <div
                ref={checkOutCalendarRef}
                className="absolute left-1/2 -translate-x-1/2 mt-10 bg-white rounded-[20px] shadow-xl w-[90vw] max-w-[700px] z-50"
              >
                <Calendar
                  checkIn={dates.checkIn}
                  checkOut={dates.checkOut}
                  onDateSelect={(d) => handleDateSelect(d)}
                />
              </div>
            )}
          </div>

          {/* GUESTS FIELD */}
          <div className="relative w-full sm:w-[241px]">
            <input
              readOnly
              className="rounded-[9px] border h-[60px] px-[16px] pe-12 w-full cursor-pointer guest-control-button"
              onClick={(e) => {
                e.stopPropagation();
                setShowCalendar(null);
                setShowGuests(true);
              }}
              value={`${guests.adults} Adult`}
            />
            <Image
              src="/user-icon.svg"
              width={14}
              height={20}
              className="absolute top-5 right-5"
              alt=""
            />

            {showGuests && (
              <div
                ref={guestsRef}
                className="absolute top-full mt-10 bg-white rounded-[16px] shadow-xl p-4 w-[300px] z-50"
              >
                <h3 className="text-lg font-bold mb-2">Guests & Rooms</h3>

                <CounterRow
                  label="Rooms"
                  subLabel="Number of rooms"
                  value={guests.rooms}
                  min={1}
                  onChange={(v) => setGuests({ ...guests, rooms: v })}
                />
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

                <Button onClick={() => setShowGuests(false)} className="w-full">
                  Done
                </Button>
              </div>
            )}
          </div>

          <Button onClick={handleSearch} className="primary-btn">
            <Image src="/search-icon.svg" width={16} height={16} alt="" />
            <span className="ml-2">Search</span>
          </Button>
        </div>
      </motion.div>
    </>
  );
};

export default HeroBanner;
