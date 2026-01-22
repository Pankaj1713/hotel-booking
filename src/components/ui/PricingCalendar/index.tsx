"use client";

import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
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
} from "date-fns";
import { Select } from "../Select";

const properties = [
  "Apple Home Stay",
  "Orange Valley Villa",
  "Mountain View Cottage",
];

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
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [property, setProperty] = useState(properties[0]);

  const [pricing, setPricing] = useState<PricingData>({
    "2024-11-22": { price: 100, cleaningFee: 10, available: true },
    "2024-11-26": { price: 100, cleaningFee: 10, available: false },
  });

  const dateKey = format(selectedDate, "yyyy-MM-dd");
  const currentDetails = pricing[dateKey] || {
    price: 100,
    cleaningFee: 10,
    available: true,
  };

  const isPast = isBefore(selectedDate, today);

  const handleToggleAvailability = () => {
    if (isPast) return;
    setPricing((prev) => ({
      ...prev,
      [dateKey]: {
        ...currentDetails,
        available: !currentDetails.available,
      },
    }));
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
        const data = pricing[key] || { price: 100, available: true };

        days.push(
          <div
            key={key}
            onClick={() => isInMonth && !isDisabled && setSelectedDate(d)}
            className={`border-b border-r border-[#D9D7D7] px-3 py-2 flex flex-col gap-1
              ${!isInMonth ? "bg-gray-50/50" : "bg-white"}
              ${
                isDisabled && isInMonth
                  ? "bg-gray-50 cursor-not-allowed"
                  : "cursor-pointer"
              }
              ${
                isSelected && !isDisabled
                  ? "bg-[#F0F4F8] ring-2 ring-inset ring-slate-200 z-10"
                  : !isDisabled
                  ? "hover:bg-gray-50"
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
                ${data.price}
              </span>
            )}
          </div>
        );

        day = addDays(day, 1);
      }
    }

    return days;
  };

  return (
    <div className=" overflow-hidden h-[calc(100vh-120px)] flex flex-col">
      {/* 🔹 MAIN CONTENT */}
      <div className="flex flex-1 min-h-0">
        {/* LEFT: CALENDAR */}
        <div className="flex-[3] py-6 pr-6 flex flex-col">
          {/* 🔹 TOP: PROPERTY SELECT (INSIDE BORDER) */}
          <div className="">
            <Select
              options={properties}
              value={property}
              onChange={setProperty}
            />
          </div>
          {/* Header */}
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

          {/* Weekdays */}
          <div className="grid grid-cols-7 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
              <div key={d} className="py-1">
                {d}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div
            className="grid grid-cols-7 border-t border-l border-[#D9D7D7]"
            style={{
              height: "420px",
            }}
          >
            {renderDays()}
          </div>
        </div>

        {/* RIGHT: SIDEBAR */}
        <div className="flex-1 border-l border-[#D9D7D7] p-6 min-w-[340px] flex flex-col">
          <div className="flex flex-col mb-4">
            <X className="text-gray-400 hover:text-gray-600 cursor-pointer mb-2" />
            <h3 className="text-lg font-bold text-gray-800">
              {format(selectedDate, "eee, d MMM yyyy")}
            </h3>
          </div>

          {/* Availability Toggle */}
          <div className="flex justify-between items-center mb-6">
            <span className="font-semibold text-gray-700">Available</span>
            <button
              onClick={handleToggleAvailability}
              disabled={isPast}
              className={`w-12 h-6 rounded-full relative transition-all ${
                currentDetails.available ? "bg-green-600" : "bg-gray-300"
              } ${isPast ? "opacity-50 cursor-not-allowed" : ""}`}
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
              label="Edit Price"
              value={currentDetails.price}
              disabled={isPast}
            />
            <SidebarInput
              label="Edit Cleaning Fee"
              value={currentDetails.cleaningFee}
              disabled={isPast}
            />
          </div>

          <div className="mt-auto pt-6 border-t border-[#D9D7D7]">
            <p className="text-xs font-bold text-gray-400 uppercase mb-1">
              Bookings
            </p>
            <p className="text-4xl font-bold text-gray-900 mb-6">2</p>
            <button className="w-full py-3 border border-[#073A56] rounded-lg text-sm font-bold text-[#073A56] hover:bg-blue-50">
              View All Bookings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================== Sidebar Input ================== */

function SidebarInput({
  label,
  value,
  disabled,
}: {
  label: string;
  value: number;
  disabled: boolean;
}) {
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
          defaultValue={value}
          disabled={disabled}
          className="w-full pl-8 pr-4 py-3 border border-[#D9D7D7] rounded-lg font-medium focus:outline-none focus:ring-2 focus:ring-slate-100"
        />
      </div>

      <button
        disabled={disabled}
        className="w-full py-3 bg-[#1B364D] text-white rounded-lg text-sm font-bold hover:bg-[#142a3d] disabled:bg-gray-400"
      >
        Update {label.split(" ")[1]}
      </button>
    </div>
  );
}
