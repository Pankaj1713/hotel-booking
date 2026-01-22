"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { isSameDay } from "date-fns";

interface CalendarProps {
  onDateSelect: (date: Date) => void;
  checkIn: Date | null;
  checkOut: Date | null;
  className?: string;
}

const normalize = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate());

export default function Calendar({
  onDateSelect,
  checkIn,
  checkOut,
  className = "",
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

  const nCheckIn = checkIn ? normalize(checkIn) : null;
  const nCheckOut = checkOut ? normalize(checkOut) : null;

  const isRange = (date: Date) => {
    const d = normalize(date);
    return (
      nCheckIn !== null && nCheckOut !== null && d > nCheckIn && d < nCheckOut
    );
  };

  const isSelected = (date: Date) => {
    const d = normalize(date);
    if (nCheckIn && isSameDay(d, nCheckIn)) return "start";
    if (nCheckOut && isSameDay(d, nCheckOut)) return "end";
    return null;
  };

  const disabled = (date: Date) => {
    const today = normalize(new Date());
    return normalize(date) < today;
  };

  const renderMonth = (monthDate: Date) => {
    const daysInMonth = getDaysInMonth(monthDate);
    // start grid on Monday
    const firstDay = (getFirstDayOfMonth(monthDate) + 6) % 7;

    const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const days = [];

    // leading blanks
    for (let i = 0; i < firstDay; i++)
      days.push(<div key={`e-${monthDate.toISOString()}-${i}`} />);

    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(monthDate.getFullYear(), monthDate.getMonth(), d);
      const dNorm = normalize(date);

      const isDis = disabled(date);
      const sel = isSelected(date);
      const inRange = isRange(date);

      days.push(
        <div key={d} className="relative flex justify-center items-center">
          {inRange && (
            <span
              className="absolute top-0 bottom-0 bg-[#E6EBEE]"
              style={{ left: "-4px", right: "-4px", zIndex: 1 }}
            />
          )}

          {sel === "start" && nCheckOut && (
            <span
              className="absolute top-0 bottom-0 bg-[#E6EBEE]"
              style={{ left: "50%", right: "-4px", zIndex: 1 }}
            />
          )}

          {sel === "end" && nCheckIn && (
            <span
              className="absolute top-0 bottom-0 bg-[#E6EBEE]"
              style={{ left: "-4px", right: "50%", zIndex: 1 }}
            />
          )}

          <button
            disabled={isDis}
            onClick={() => {
              if (isDis) return;
              onDateSelect(dNorm);
            }}
            className={`relative z-10 h-10 w-10 flex items-center justify-center
              ${
                sel === "start" || sel === "end"
                  ? "bg-[#073A56] text-white rounded-full"
                  : isDis
                  ? "text-gray-300"
                  : "text-slate-800"
              }
            `}
          >
            {d}
          </button>
        </div>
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

        <div className="grid grid-cols-7 gap-1 text-xs text-slate-500 font-semibold uppercase border-b pb-1">
          {dayNames.map((dn) => (
            <div key={dn} className="text-center py-1">
              {dn}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 mt-2">{days}</div>
      </div>
    );
  };

  return (
    <div className={`w-full bg-white rounded-3xl p-6 shadow-2xl ${className}`}>
      <div className="flex justify-between mb-6 pb-4 border-b">
        <button
          onClick={prevMonth}
          className="p-2 border rounded-full text-white bg-[#353535] transition-colors"
        >
          <ChevronLeft size={20} />
        </button>

        <button
          onClick={nextMonth}
          className="p-2 border rounded-full text-white bg-[#353535] transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {renderMonth(currentMonth)}
        {renderMonth(
          new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1)
        )}
      </div>
    </div>
  );
}
