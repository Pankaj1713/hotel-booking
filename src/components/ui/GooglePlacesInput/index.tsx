"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Props {
  value: string;
  onChange: (val: string) => void;
  onSelect: (place: google.maps.places.PlaceResult) => void;
  placeholder?: string;
  className?: string;
  searchTypes?: string[]; // Added to switch between 'geocode' (address) and '(cities)'
}

export default function GooglePlacesInput({
  value,
  onChange,
  onSelect,
  placeholder = "Start typing your address...",
  className = "",
  searchTypes = ["geocode", "establishment"], // Default to specific addresses for hosting
}: Props) {
  const [predictions, setPredictions] = useState<
    google.maps.places.AutocompletePrediction[]
  >([]);
  const [showDropdown, setShowDropdown] = useState(false);

  const autocompleteService =
    useRef<google.maps.places.AutocompleteService | null>(null);
  const placesService = useRef<google.maps.places.PlacesService | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.google) {
      autocompleteService.current =
        new google.maps.places.AutocompleteService();
      // Dummy div needed for PlacesService
      placesService.current = new google.maps.places.PlacesService(
        document.createElement("div")
      );
    }
  }, []);

  // Handle Outside Click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (val: string) => {
    onChange(val);
    if (!val) {
      setPredictions([]);
      setShowDropdown(false);
      return;
    }

    if (autocompleteService.current) {
      autocompleteService.current.getPlacePredictions(
        { input: val, types: searchTypes },
        (results, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && results) {
            setPredictions(results);
            setShowDropdown(true);
          } else {
            setPredictions([]);
          }
        }
      );
    }
  };

  const handleSelectPrediction = (placeId: string, description: string) => {
    onChange(description);
    setShowDropdown(false);

    if (placesService.current) {
      placesService.current.getDetails(
        {
          placeId,
          fields: [
            "formatted_address",
            "geometry",
            "address_components",
            "name",
          ],
        },
        (place, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && place) {
            onSelect(place);
          }
        }
      );
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Styled Input Container */}
      <div
        className={`
          relative flex flex-col justify-center 
          h-[64px] px-4 rounded-[12px] 
          border border-gray-400 bg-white 
          transition-all duration-200 
          hover:border-gray-800 
          ${className}
        `}
      >
        <label className="text-[11px] uppercase tracking-wider font-bold text-gray-500 mb-0.5">
          Address
        </label>
        <input
          value={value}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => value && setShowDropdown(true)}
          placeholder={placeholder}
          className="w-full text-base font-medium text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
          type="text"
          autoComplete="off"
        />
      </div>

      {/* Dropdown Results */}
      {showDropdown && predictions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-[12px] shadow-[0_6px_20px_rgba(0,0,0,0.15)] border border-gray-100 py-2 z-50 overflow-hidden max-h-[300px">
          {predictions.map((prediction) => (
            <div
              key={prediction.place_id}
              onClick={() =>
                handleSelectPrediction(
                  prediction.place_id,
                  prediction.description
                )
              }
              className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-0"
            >
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                {/* Standard Location Pin Icon */}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-gray-500"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-900">
                  {prediction.structured_formatting.main_text}
                </span>
                <span className="text-xs text-gray-500 truncate">
                  {prediction.structured_formatting.secondary_text}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
