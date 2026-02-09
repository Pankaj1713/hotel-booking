"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MIN_PRICE,
  MAX_PRICE,
  PLACE_TYPES,
  HISTOGRAM_DATA,
} from "@/utils/constants";

interface FilterModalProps {
  onApply?: (filters: any) => void;
  onClose?: () => void;
}

const Filter = ({ onApply, onClose }: FilterModalProps) => {
  // --- 1. STATE MANAGEMENT ---
  const [type, setType] = useState("any");
  const [min, setMin] = useState(MIN_PRICE);
  const [max, setMax] = useState(MAX_PRICE);

  // Rooms & Beds state
  const [bedrooms, setBedrooms] = useState(0); // 0 = Any
  const [beds, setBeds] = useState(0);
  const [bathrooms, setBathrooms] = useState(0);

  // Amenities State
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  // Features State
  const [isInstantBook, setIsInstantBook] = useState(false);
  const [isSelfCheckIn, setIsSelfCheckIn] = useState(false);
  const [isFreeCancellation, setIsFreeCancellation] = useState(false);
  const [isAllowPets, setIsAllowPets] = useState(false);

  // --- 2. HANDLERS ---

  // Price
  const handleSliderChange = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    value: number | string,
    otherBound: number,
    isMin: boolean
  ) => {
    let val = Number(value);
    if (isMin) val = Math.min(val, otherBound - 1);
    else val = Math.max(val, otherBound + 1);
    setter(val);
  };

  const handleInputChange = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    e: React.ChangeEvent<HTMLInputElement>,
    otherBound: number,
    isMin: boolean
  ) => {
    let val = Number(e.target.value.replace(/\D/g, ""));
    if (isNaN(val)) val = isMin ? MIN_PRICE : MAX_PRICE;
    handleSliderChange(setter, val, otherBound, isMin);
  };

  // Rooms & Beds
  const decrement = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    value: number
  ) => {
    if (value > 0) setter(value - 1);
  };

  const increment = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    value: number
  ) => {
    setter(value + 1);
  };

  // Toggle Amenities (Kitchen, Wifi, etc.)
  const toggleAmenity = (amenityKey: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenityKey)
        ? prev.filter((a) => a !== amenityKey)
        : [...prev, amenityKey]
    );
  };

  // --- 3. ACTIONS ---

  const handleApply = () => {
    if (onApply) {
      // 1. Map Place Type to specific labels
      let formattedType = "Any Type"; // Default
      if (type === "home") formattedType = "Entire Home";
      else if (type === "room") formattedType = "Room";
      else if (type === "any") formattedType = "Any Type";

      const filters = {
        // Map to: [Any Type, Entire Home, Room]
        placeType: formattedType,
        minPrice: min,
        maxPrice: max,
        bedrooms: bedrooms > 0 ? bedrooms : 0,
        beds: beds > 0 ? beds : 0,
        bathrooms: bathrooms > 0 ? bathrooms : 0,

        // 2. Send Amenities as Array of Strings directly
        amenities: selectedAmenities,

        // Booleans
        isAllowPets,
        isInstantBook,
        isSelfCheckIn,
        isFreeCancellation,
      };
      onApply(filters);
    }
    if (onClose) onClose();
  };

  const handleClear = () => {
    setType("any");
    setMin(MIN_PRICE);
    setMax(MAX_PRICE);
    setBedrooms(0);
    setBeds(0);
    setBathrooms(0);
    setSelectedAmenities([]);
    setIsAllowPets(false);
    setIsInstantBook(false);
    setIsSelfCheckIn(false);
    setIsFreeCancellation(false);
  };

  const minPos = ((min - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;
  const maxPos = ((max - MIN_PRICE) / (MAX_PRICE - MIN_PRICE)) * 100;

  return (
    <div className="flex flex-col h-full relative">
      <div className="h-[90vh] overflow-auto pb-44 pr-[30px] mr-[-30px]">
        {/* Type of place */}
        <div>
          <label className="text-base font-semibold mb-3 block">
            Type of place
          </label>
          <div className="flex rounded-full border border-color w-full overflow-hidden">
            {PLACE_TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setType(t.value)}
                className={`flex-1 rounded-full p-3 text-sm transition-colors cursor-pointer
                ${
                  type === t.value
                    ? "bg-[#073A56] text-white"
                    : "bg-white hover:bg-gray-100"
                }
                focus:outline-none`}
                style={
                  t.value === "any"
                    ? {
                        borderTopLeftRadius: "9999px",
                        borderBottomLeftRadius: "9999px",
                      }
                    : t.value === "home"
                    ? {
                        borderTopRightRadius: "9999px",
                        borderBottomRightRadius: "9999px",
                      }
                    : {}
                }
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="border-t-1 border-color my-5"></div>
        {/* Price range */}
        <div>
          <label className="text-base font-semibold mb-3 block">
            Price range
          </label>
          <p className="text-sm text-gray-500 mb-6">
            Nightly prices including fees and taxes
          </p>

          <div className="w-full max-w-xl px-2">
            {/* Histogram */}
            <div className="flex items-end h-16 space-x-1 mb-[-10px] px-2">
              {HISTOGRAM_DATA.map((h, idx) => {
                const barMin =
                  MIN_PRICE +
                  (idx * (MAX_PRICE - MIN_PRICE)) / HISTOGRAM_DATA.length;
                const barMax =
                  MIN_PRICE +
                  ((idx + 1) * (MAX_PRICE - MIN_PRICE)) / HISTOGRAM_DATA.length;
                const active = barMin >= min && barMax <= max;
                return (
                  <div
                    key={idx}
                    className={`flex-1 rounded-t-sm transition-colors duration-200 ${
                      active ? "bg-[#073A56]" : "bg-gray-200"
                    }`}
                    style={{
                      height: `${(h / Math.max(...HISTOGRAM_DATA)) * 100}%`,
                    }}
                  />
                );
              })}
            </div>

            {/* Multi-Range Slider Container */}
            <div className="relative w-full h-10 flex items-center">
              {/* The Visual Track */}
              <div className="absolute w-full h-[2px] bg-gray-200 rounded-full"></div>
              <div
                className="absolute h-[2px] bg-[#073A56]"
                style={{ left: `${minPos}%`, right: `${100 - maxPos}%` }}
              ></div>

              {/* Actual Range Inputs */}
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                value={min}
                onChange={(e) =>
                  handleSliderChange(setMin, e.target.value, max, true)
                }
                className="range-input absolute w-full appearance-none bg-transparent pointer-events-none z-20"
              />
              <input
                type="range"
                min={MIN_PRICE}
                max={MAX_PRICE}
                value={max}
                onChange={(e) =>
                  handleSliderChange(setMax, e.target.value, min, false)
                }
                className="range-input absolute w-full appearance-none bg-transparent pointer-events-none z-20"
              />
            </div>
          </div>

          {/* Input Boxes */}
          <div className="flex justify-between w-full max-w-xl px-2 mt-4 gap-4">
            <div className="flex-1 border border-gray-300 rounded-xl p-3 focus-within:ring-2 focus-within:ring-black">
              <label className="block text-xs text-gray-500">Minimum</label>
              <div className="flex items-center">
                <span className="text-sm mr-1">$</span>
                <input
                  type="text"
                  value={min}
                  onChange={(e) => handleInputChange(setMin, e, max, true)}
                  className="w-full outline-none text-sm"
                />
              </div>
            </div>
            <div className="flex-1 border border-gray-300 rounded-xl p-3 focus-within:ring-2 focus-within:ring-black">
              <label className="block text-xs text-gray-500">Maximum</label>
              <div className="flex items-center">
                <span className="text-sm mr-1">$</span>
                <input
                  type="text"
                  value={max}
                  onChange={(e) => handleInputChange(setMax, e, min, false)}
                  className="w-full outline-none text-sm"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="border-t-1 border-color my-5"></div>
        {/* Rooms & Beds */}
        <div>
          <label className="text-base font-semibold mb-3 block">
            Rooms & Beds
          </label>
          <div className="space-y-3 text-base">
            {/* Bedrooms */}
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Bedrooms</span>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => decrement(setBedrooms, bedrooms)}
                  className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                >
                  −
                </button>
                <span className="text-sm block w-7 text-center">
                  {bedrooms}
                </span>
                <button
                  type="button"
                  onClick={() => increment(setBedrooms, bedrooms)}
                  className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
            {/* Beds */}
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Beds</span>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => decrement(setBeds, beds)}
                  className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                >
                  −
                </button>
                <span className="text-sm block w-7 text-center">{beds}</span>
                <button
                  type="button"
                  onClick={() => increment(setBeds, beds)}
                  className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
            {/* Bathrooms */}
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">Bathrooms</span>
              <div className="flex items-center space-x-3">
                <button
                  type="button"
                  onClick={() => decrement(setBathrooms, bathrooms)}
                  className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                >
                  −
                </button>
                <span className="text-sm block w-7 text-center">
                  {bathrooms}
                </span>
                <button
                  type="button"
                  onClick={() => increment(setBathrooms, bathrooms)}
                  className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t-1 border-color my-5"></div>
        {/* Amenities */}
        <div>
          <label className="text-base font-semibold mb-3 block">
            Amenities
          </label>
          <div className="flex flex-wrap gap-3.5">
            {/* Kitchen */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAmenities.includes("kitchen")}
                onChange={() => toggleAmenity("kitchen")}
              />
              <span className="checkmark flex gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      selectedAmenities.includes("kitchen")
                        ? "opacity-0"
                        : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/kitchen-black-icon.svg"
                      alt="Icon"
                      width={17}
                      height={17}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      selectedAmenities.includes("kitchen")
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/kitchen-blue-icon.svg"
                      alt="Icon"
                      width={17}
                      height={17}
                    />
                  </span>
                </i>
                Kitchen
              </span>
            </label>

            {/* Washing Machine */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAmenities.includes("washing_machine")}
                onChange={() => toggleAmenity("washing_machine")}
              />
              <span className="checkmark flex gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      selectedAmenities.includes("washing_machine")
                        ? "opacity-0"
                        : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/machine-black-icon.svg"
                      alt="Icon"
                      width={19}
                      height={17}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      selectedAmenities.includes("washing_machine")
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/machine-blue-icon.svg"
                      alt="Icon"
                      width={19}
                      height={17}
                    />
                  </span>
                </i>
                Washing Machine
              </span>
            </label>

            {/* TV */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAmenities.includes("tv")}
                onChange={() => toggleAmenity("tv")}
              />
              <span className="checkmark flex gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      selectedAmenities.includes("tv")
                        ? "opacity-0"
                        : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/tv-black-icon.svg"
                      alt="Icon"
                      width={19}
                      height={17}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      selectedAmenities.includes("tv")
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/tv-blue-icon.svg"
                      alt="Icon"
                      width={19}
                      height={17}
                    />
                  </span>
                </i>
                Television
              </span>
            </label>

            {/* Wifi */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAmenities.includes("wifi")}
                onChange={() => toggleAmenity("wifi")}
              />
              <span className="checkmark flex items-center gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      selectedAmenities.includes("wifi")
                        ? "opacity-0"
                        : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/wifi-black-icon.svg"
                      alt="Icon"
                      width={19}
                      height={14}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      selectedAmenities.includes("wifi")
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/wifi-blue-icon.svg"
                      alt="Icon"
                      width={19}
                      height={14}
                    />
                  </span>
                </i>
                Free Wireless Internet
              </span>
            </label>

            {/* Pool */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAmenities.includes("pool")}
                onChange={() => toggleAmenity("pool")}
              />
              <span className="checkmark flex items-center gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      selectedAmenities.includes("pool")
                        ? "opacity-0"
                        : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/pool-black-icon.svg"
                      alt="Icon"
                      width={19}
                      height={17}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      selectedAmenities.includes("pool")
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/pool-blue-icon.svg"
                      alt="Icon"
                      width={19}
                      height={17}
                    />
                  </span>
                </i>
                Pool
              </span>
            </label>

            {/* BBQ */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={selectedAmenities.includes("bbq")}
                onChange={() => toggleAmenity("bbq")}
              />
              <span className="checkmark flex items-center gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      selectedAmenities.includes("bbq")
                        ? "opacity-0"
                        : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/bbq-black-icon.svg"
                      alt="Icon"
                      width={16}
                      height={24}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      selectedAmenities.includes("bbq")
                        ? "opacity-100"
                        : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/bbq-blue-icon.svg"
                      alt="Icon"
                      width={16}
                      height={24}
                    />
                  </span>
                </i>
                Barbecue
              </span>
            </label>
          </div>
        </div>
        <div className="mt-4">
          <a
            className="text-sm font-semibold underline flex gap-2 items-center hover:no-underline"
            href="javascript://"
          >
            Show All Amenities{" "}
            <i>
              <Image
                src="/arrow-down-black-icon.svg"
                alt="Icon"
                width={12}
                height={9}
              />
            </i>{" "}
          </a>
        </div>
        <div className="border-t-1 border-color my-5"></div>

        {/* More Features / Amenities 2 */}
        <div>
          <label className="text-base font-semibold mb-3 block">
            Amenities
          </label>
          <div className="flex flex-wrap gap-3.5">
            {/* Instant Book */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={isInstantBook}
                onChange={() => setIsInstantBook(!isInstantBook)}
              />
              <span className="checkmark flex gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      isInstantBook ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/instant-black-icon.svg"
                      alt="Icon"
                      width={14}
                      height={17}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      isInstantBook ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/instant-blue-icon.svg"
                      alt="Icon"
                      width={14}
                      height={17}
                    />
                  </span>
                </i>
                Instant Book
              </span>
            </label>

            {/* Self Check-In */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={isSelfCheckIn}
                onChange={() => setIsSelfCheckIn(!isSelfCheckIn)}
              />
              <span className="checkmark flex gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      isSelfCheckIn ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/key-black-icon.svg"
                      alt="Icon"
                      width={19}
                      height={19}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      isSelfCheckIn ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/key-blue-icon.svg"
                      alt="Icon"
                      width={19}
                      height={19}
                    />
                  </span>
                </i>
                Self Check-In
              </span>
            </label>

            {/* Free Cancellation */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={isFreeCancellation}
                onChange={() => setIsFreeCancellation(!isFreeCancellation)}
              />
              <span className="checkmark flex gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      isFreeCancellation ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/calender-black-icon.svg"
                      alt="Icon"
                      width={20}
                      height={20}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      isFreeCancellation ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/calender-blue-icon.svg"
                      alt="Icon"
                      width={20}
                      height={20}
                    />
                  </span>
                </i>
                Free Cancellation
              </span>
            </label>

            {/* Allow Pets */}
            <label className="custom-check-bx cursor-pointer">
              <input
                type="checkbox"
                checked={isAllowPets}
                onChange={() => setIsAllowPets(!isAllowPets)}
              />
              <span className="checkmark flex gap-2">
                <i className="w-[20px] h-[20px] flex items-center justify-center relative">
                  <span
                    className={`default-icon absolute ${
                      isAllowPets ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    <Image
                      src="/foot-black-icon.svg"
                      alt="Icon"
                      width={20}
                      height={20}
                    />
                  </span>
                  <span
                    className={`active-icon absolute ${
                      isAllowPets ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <Image
                      src="/foot-blue-icon.svg"
                      alt="Icon"
                      width={20}
                      height={20}
                    />
                  </span>
                </i>
                Allow Pets
              </span>
            </label>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between mx-[-24px] px-6 sticky shadow-[0px_-8px_24px_0px_rgba(0,0,0,0.08)] bg-white bottom-0 h-[96px] z-10">
        <div>
          <button
            className="text-sm font-semibold underline flex gap-2 items-center hover:no-underline text-gray-800"
            onClick={handleClear}
          >
            Clear all Filter
          </button>
        </div>
        <div>
          <button onClick={handleApply} className="primary-btn">
            Apply Filter
          </button>
        </div>
      </div>
    </div>
  );
};

export default Filter;
