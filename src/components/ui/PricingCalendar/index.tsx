"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  isBefore,
  startOfToday,
  getMonth,
  getYear,
} from "date-fns";

import { Select } from "../Select";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { getAPI, putAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";

/* ---------------- TYPES ---------------- */
interface Property {
  _id: string;
  title?: string;
  serialId: string;
}

interface DayData {
  price: number;
  cleaningFee: number;
  available: boolean;
}

interface PricingData {
  [key: string]: DayData;
}

export default function PricingCalendar() {
  const today = useMemo(() => startOfToday(), []);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const propertyId = searchParams.get("id");

  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [propertyList, setPropertyList] = useState<Property[]>([]);
  const [selectedTitle, setSelectedTitle] = useState("");
  const [propPage, setPropPage] = useState(0);
  const [propSearch, setPropSearch] = useState("");
  const [isPropLoading, setIsPropLoading] = useState(false);
  const [hasMoreProps, setHasMoreProps] = useState(true);
  const [pricing, setPricing] = useState<PricingData>({});
  const [isCalendarLoading, setIsCalendarLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const dateKey = format(selectedDate, "yyyy-MM-dd");
  const currentDetails = pricing[dateKey] || {
    price: 0,
    cleaningFee: 0,
    available: true,
  };
  const isPast = isBefore(selectedDate, today);

  const fetchProperties = useCallback(
    async (page: number, search: string, isNewSearch: boolean) => {
      setIsPropLoading(true);
      try {
        const res = await getAPI(
          `${APIS.GRT_PROPERTY_DROPDOWN}?page=${page}&limit=10&search=${search}`
        );
        const activities = res?.data?.activities || [];
        setPropertyList((prev) =>
          isNewSearch ? activities : [...prev, ...activities]
        );
        setHasMoreProps(activities.length === 10);

        if (isNewSearch && activities.length > 0) {
          const initial =
            activities.find((p: Property) => p._id === propertyId) ||
            activities[0];
          setSelectedTitle(initial.title || initial.serialId);
          if (!propertyId) router.replace(`${pathname}?id=${initial._id}`);
        }
      } catch (error) {
        console.error("Property fetch error:", error);
      } finally {
        setIsPropLoading(false);
      }
    },
    [propertyId, router, pathname]
  );

  const fetchPricing = useCallback(async () => {
    if (!propertyId) return;
    setIsCalendarLoading(true);
    try {
      const month = getMonth(currentMonth) + 1;
      const year = getYear(currentMonth);
      const res = await getAPI(
        `${APIS.GET_PROERTY_PRICING}?month=${month}&year=${year}&propertyId=${propertyId}`
      );
      if (res?.data?.calendar) {
        const formatted: PricingData = {};
        Object.entries(res.data.calendar).forEach(
          ([date, details]: [string, any]) => {
            formatted[date] = {
              price: details.price || 0,
              cleaningFee: details.cleaningFee || 0,
              available: details.status === "available",
            };
          }
        );
        setPricing(formatted);
      }
    } catch (error) {
      console.error("Pricing fetch error:", error);
    } finally {
      setIsCalendarLoading(false);
    }
  }, [currentMonth, propertyId]);

  const handleUpdatePrice = async (
    newVal: number | boolean,
    type: "price" | "cleaningFee" | "status"
  ) => {
    if (!propertyId) return;
    setIsUpdating(true);

    const payload = {
      dates: [dateKey],
      propertyId: propertyId,
      price:
        type === "price" ? newVal.toString() : currentDetails.price.toString(),
      status:
        type === "status"
          ? newVal
            ? "available"
            : "unavailable"
          : currentDetails.available
          ? "available"
          : "unavailable",
    };

    try {
      await putAPI(APIS.SET_OVERRIDE_PRICE, payload);
      fetchPricing();
    } catch (error) {
      console.error("Update failed:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  useEffect(() => {
    fetchProperties(0, "", true);
  }, []);

  useEffect(() => {
    if (propertyId && propertyList.length > 0) {
      const activeProperty = propertyList.find((p) => p._id === propertyId);
      if (activeProperty)
        setSelectedTitle(activeProperty.title || activeProperty.serialId);
    }
  }, [propertyId, propertyList]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setPropPage(0);
      fetchProperties(0, propSearch, true);
    }, 500);
    return () => clearTimeout(timer);
  }, [propSearch, fetchProperties]);

  useEffect(() => {
    fetchPricing();
  }, [fetchPricing]);

  const handleLoadMore = () => {
    if (!isPropLoading && hasMoreProps) {
      const next = propPage + 1;
      setPropPage(next);
      fetchProperties(next, propSearch, false);
    }
  };

  const handlePropertyChange = (title: string) => {
    const found = propertyList.find((p) => (p.title || p.serialId) === title);
    if (found) {
      setSelectedTitle(title);
      router.push(`${pathname}?id=${found._id}`);
    }
  };

  const renderDays = () => {
    const monthStart = startOfMonth(currentMonth);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(endOfMonth(monthStart));
    const days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const d = day;
        const key = format(d, "yyyy-MM-dd");
        const isInMonth = isSameMonth(d, monthStart);
        const isSelected = isSameDay(d, selectedDate);
        const isDisabled = isBefore(d, today);
        const data = pricing[key] || { price: 0, available: true };

        // Handle background color exclusively to avoid CSS conflicts
        let cellBg = "bg-white";
        if (!isInMonth) {
          cellBg = "bg-gray-50/50";
        } else if (isSelected && !isDisabled) {
          cellBg = "bg-[#E6EBEE]";
        } else if (isDisabled) {
          cellBg = "bg-gray-50";
        }

        days.push(
          <div
            key={key}
            onClick={() => isInMonth && !isDisabled && setSelectedDate(d)}
            className={`border-b border-r border-[#D9D7D7] px-3 py-6 flex flex-col gap-1 min-h-[64px] relative transition-colors duration-200
              ${cellBg}
              ${
                isDisabled && isInMonth
                  ? "cursor-not-allowed"
                  : "cursor-pointer"
              }
              ${
                isSelected && !isDisabled
                  ? "ring-2 ring-inset ring-slate-300 z-10"
                  : !isDisabled
                  ? "hover:bg-gray-100"
                  : ""
              }
            `}
          >
            <span
              className={`text-[11px] font-semibold ${
                !data.available || isDisabled || !isInMonth
                  ? "text-gray-300"
                  : "text-gray-500"
              }`}
            >
              {isInMonth ? format(d, "d") : ""}
            </span>
            {isInMonth && (
              <span
                className={`font-bold text-sm ${
                  !data.available || isDisabled
                    ? "text-gray-300"
                    : "text-gray-900"
                }`}
              >
                {data.price > 0 ? `$${data.price}` : "--"}
              </span>
            )}
            {isInMonth && !data.available && !isDisabled && (
              <div className="absolute inset-0 bg-red-50/10 pointer-events-none" />
            )}
          </div>
        );
        day = addDays(day, 1);
      }
    }
    return days;
  };

  return (
    <div className="overflow-y-auto md:overflow-hidden h-full md:h-[calc(100vh-120px)] flex flex-col bg-gray-50/30">
      <div className="flex flex-col md:flex-row flex-1 min-h-0">
        {/* LEFT: CALENDAR */}
        <div className="w-full md:flex-[3] p-4 md:py-6 md:pr-6 flex flex-col min-h-0">
          <div className="mb-4">
            <Select
              options={propertyList.map((p) => ({
                id: p._id,
                title: p.title || p.serialId,
              }))}
              value={selectedTitle}
              isLoading={isPropLoading}
              onSearch={setPropSearch}
              onLoadMore={handleLoadMore}
              onChange={handlePropertyChange}
            />
          </div>

          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-lg font-semibold text-gray-800">
              {format(currentMonth, "MMMM yyyy")}
            </h2>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-7 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 border-t border-l border-[#D9D7D7] flex-1 bg-white relative">
            {isCalendarLoading ? <CalendarSkeleton /> : renderDays()}
          </div>
        </div>

        {/* RIGHT: SIDEBAR */}
        <div className="w-full md:flex-1 border-t md:border-t-0 md:border-l border-[#D9D7D7] p-6 md:min-w-[340px] flex flex-col bg-white">
          <div className="flex flex-col mb-4">
            <h3 className="text-lg font-bold text-gray-800">
              {format(selectedDate, "eee, d MMM yyyy")}
            </h3>
          </div>

          <div className="flex justify-between items-center pb-6 mb-6 border-b border-[#D9D7D7]">
            <span className="font-semibold text-gray-700">Available</span>
            <button
              onClick={() =>
                handleUpdatePrice(!currentDetails.available, "status")
              }
              disabled={isPast || isCalendarLoading || isUpdating}
              className={`w-12 h-6 rounded-full relative transition-all ${
                currentDetails.available ? "bg-[#1C374D]" : "bg-gray-300"
              } ${
                isPast || isCalendarLoading || isUpdating
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${
                  currentDetails.available ? "left-7" : "left-1"
                }`}
              />
            </button>
          </div>

          <div className="space-y-6">
            <SidebarInput
              key={`price-${dateKey}`}
              label="Edit Price"
              value={currentDetails.price}
              disabled={isPast || isCalendarLoading || isUpdating}
              onUpdate={(val) => handleUpdatePrice(val, "price")}
            />
            <SidebarInput
              key={`fee-${dateKey}`}
              label="Edit Cleaning Fee"
              value={currentDetails.cleaningFee}
              disabled={isPast || isCalendarLoading || isUpdating}
              onUpdate={(val) => handleUpdatePrice(val, "cleaningFee")}
            />
          </div>

          <div className="mt-8 md:mt-auto pt-6 border-t border-[#D9D7D7]">
            <p className="text-xs font-bold text-gray-400 uppercase mb-1">
              Bookings
            </p>
            <p className="text-4xl font-bold text-gray-900 mb-6">2</p>
            <button className="w-full py-3 border border-[#073A56] rounded-lg text-sm font-bold text-[#073A56] hover:bg-blue-50 transition-colors">
              View All Bookings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- HELPER COMPONENTS ---------------- */

function CalendarSkeleton() {
  return (
    <>
      {Array.from({ length: 35 }).map((_, i) => (
        <div
          key={i}
          className="border-b border-r border-[#D9D7D7] px-3 py-6 flex flex-col gap-2 min-h-[64px] bg-white animate-pulse"
        >
          <div className="h-3 w-4 bg-gray-200 rounded"></div>
          <div className="h-4 w-10 bg-gray-100 rounded"></div>
        </div>
      ))}
    </>
  );
}

function SidebarInput({
  label,
  value,
  disabled,
  onUpdate,
}: {
  label: string;
  value: number;
  disabled: boolean;
  onUpdate: (val: number) => void;
}) {
  const [inputValue, setInputValue] = useState(value);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  return (
    <div className={`space-y-2 ${disabled ? "opacity-50" : ""}`}>
      <label className="block text-sm font-bold text-gray-600 mb-1">
        {label}
      </label>
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
          $
        </span>
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(Number(e.target.value))}
          disabled={disabled}
          className="w-full pl-8 pr-4 py-3 border border-[#D9D7D7] rounded-lg font-medium focus:outline-none focus:border-[#1B364D]"
        />
      </div>
      <button
        onClick={() => onUpdate(inputValue)}
        className="w-full py-3 bg-[#1B364D] text-white rounded-lg text-sm font-bold disabled:bg-gray-400 transition-colors"
      >
        Update {label.split(" ")[1]}
      </button>
    </div>
  );
}
