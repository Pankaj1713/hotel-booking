"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { isSameDay } from "date-fns"; // Helper function for robust date comparisons

interface CalendarProps {
  onDateSelect: (date: Date) => void;
  checkIn: Date | null;
  checkOut: Date | null;
}

export default function Calendar({
  onDateSelect,
  checkIn,
  checkOut,
}: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();

  const getFirstDayOfMonth = (date: Date) =>
    new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const nextMonth = () =>
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
    );

  const prevMonth = () =>
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1)
    );

  const isRange = (date: Date) =>
    checkIn && checkOut && date > checkIn && date < checkOut;

  const isSelected = (date: Date) => {
    if (checkIn && isSameDay(date, checkIn)) return "start";
    if (checkOut && isSameDay(date, checkOut)) return "end";
    return null;
  };

  const disabled = (date: Date) =>
    date < new Date(new Date().setHours(0, 0, 0, 0));

  const renderMonth = (monthDate: Date) => {
    const daysInMonth = getDaysInMonth(monthDate);
    // Adjusted: Sunday is 0, Monday is 1, ..., Saturday is 6.
    // getDay() returns 0 for Sunday. To start grid at Monday (1), we adjust.
    const firstDay = (getFirstDayOfMonth(monthDate) + 6) % 7;

    const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const days = [];

    // Empty divs for leading blank spaces
    for (let i = 0; i < firstDay; i++) days.push(<div key={`e-${i}`} />);

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(monthDate.getFullYear(), monthDate.getMonth(), d);

      const isDis = disabled(date);
      const sel = isSelected(date);
      const inRange = isRange(date);

      const baseClasses =
        "py-2 text-sm transition font-medium h-10 w-10 flex items-center justify-center";
      let styleClasses = "";

      if (isDis) {
        styleClasses = "text-gray-300 cursor-not-allowed";
      } else if (sel === "start" || sel === "end") {
        styleClasses = "bg-rose-500 text-white rounded-full";
        // Special class for range ends to ensure full coverage
        if (sel === "start" && checkOut) styleClasses += " rounded-r-none";
        if (sel === "end" && checkIn) styleClasses += " rounded-l-none";
      } else if (inRange) {
        styleClasses = "bg-rose-100 text-slate-800 rounded-none";
      } else {
        styleClasses = "hover:bg-gray-100 text-slate-800 rounded-full";
      }
      // -----------------------------------------------------

      days.push(
        <button
          key={d}
          disabled={isDis}
          onClick={() => !isDis && onDateSelect(date)}
          className={`${baseClasses} ${styleClasses}`}
        >
          {d}
        </button>
      );
    }

    return (
      <div className="flex-1">
        <div className="flex justify-center mb-4">
          <h3 className="font-semibold text-lg text-gray-800">
            {monthDate.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </h3>
        </div>

        {/* Day Name Row */}
        <div className="grid grid-cols-7 gap-1 text-xs text-slate-500 font-semibold uppercase border-b pb-1">
          {dayNames.map((d) => (
            <div key={d} className="text-center py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Date Grid */}
        <div className="grid grid-cols-7 gap-1 mt-2">{days}</div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-2xl border border-gray-100">
      <div className="flex justify-between mb-4 pb-2 border-b">
        <button
          onClick={prevMonth}
          className="p-2 border rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
          title="Previous Month"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={nextMonth}
          className="p-2 border rounded-full text-gray-600 hover:bg-gray-100 transition-colors"
          title="Next Month"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {renderMonth(currentMonth)}
        {renderMonth(
          new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
        )}
      </div>
    </div>
  );
}
