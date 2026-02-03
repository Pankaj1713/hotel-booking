"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Search, Loader2 } from "lucide-react";

interface SelectProps {
  options: { id: string; title: string }[]; // Changed to object to track IDs
  value: string;
  onChange: (title: string) => void;
  onSearch: (term: string) => void;
  onLoadMore: () => void;
  isLoading?: boolean;
  className?: string;
}

export const Select = ({
  options,
  value,
  onChange,
  onSearch,
  onLoadMore,
  isLoading,
  className = "",
}: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (!dropdownRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleScroll = () => {
    if (!scrollRef.current || isLoading) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    if (scrollHeight - scrollTop <= clientHeight + 10) {
      onLoadMore();
    }
  };

  return (
    <div ref={dropdownRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between rounded-md border border-gray-300 bg-white px-4 py-3 text-sm font-medium transition-all hover:border-gray-400 focus:outline-none"
      >
        <span className="truncate">{value || "Select Property"}</span>
        <ChevronDown
          size={18}
          className={`text-gray-500 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-2 w-full rounded-md border border-gray-200 bg-white shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-100">
          {/* Search Input */}
          <div className="p-2 border-b border-gray-100 sticky top-0 bg-white z-10">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={14}
              />
              <input
                autoFocus
                type="text"
                placeholder="Search properties..."
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-1 focus:ring-[#073A56]"
                onChange={(e) => onSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Options List */}
          <div
            ref={scrollRef}
            onScroll={handleScroll}
            className="max-h-60 overflow-y-auto"
          >
            {options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  onChange(option.title);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 text-sm text-left transition-colors hover:bg-gray-50 ${
                  option.title === value
                    ? "font-bold text-[#073A56] bg-gray-50"
                    : "text-gray-700"
                }`}
              >
                <span>{option.title}</span>
                {option.title === value && <Check size={16} />}
              </button>
            ))}

            {isLoading && (
              <div className="flex justify-center p-3">
                <Loader2 className="animate-spin text-gray-400" size={20} />
              </div>
            )}

            {options.length === 0 && !isLoading && (
              <div className="p-4 text-center text-sm text-gray-500">
                No properties found
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
