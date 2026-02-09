"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface Props {
  value: string;
  onChange: (val: string) => void;
  onSelect: (place: google.maps.places.PlaceResult) => void;
  placeholder?: string;
  className?: string; // Added optional className prop
}

export default function GooglePlacesInput({
  value,
  onChange,
  onSelect,
  placeholder = "Where are you going?",
  className = "", // Default to empty string
}: Props) {
  const [predictions, setPredictions] = useState<
    google.maps.places.AutocompletePrediction[]
  >([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const autocompleteService =
    useRef<google.maps.places.AutocompleteService | null>(null);
  const placesService = useRef<google.maps.places.PlacesService | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.google) return;
    autocompleteService.current = new google.maps.places.AutocompleteService();
    // We need a dummy element to instantiate PlacesService if we want details later
    placesService.current = new google.maps.places.PlacesService(
      document.createElement("div")
    );
  }, []);

  // Handle outside click to close dropdown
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
        { input: val, types: ["(cities)"] }, // Filter by cities for hotel search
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

    // Fetch details to get geometry (lat/lng) like the original component did
    if (placesService.current) {
      placesService.current.getDetails(
        { placeId, fields: ["formatted_address", "geometry", "name"] },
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
      {/* Input Field with Custom Styling */}
      <div className="relative group">
        <div
          // Appended className here so you can override borders, background, height etc.
          className={`rounded-[9px] border h-[60px] px-[16px] w-full flex flex-col justify-center bg-white transition-colors hover:border-gray-400 focus-within:border-black ${className}`}
        >
          <label className="text-xs text-gray-500 font-semibold mb-[2px]">
            Destination
          </label>
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => handleInputChange(e.target.value)}
            onFocus={() => value && setShowDropdown(true)}
            placeholder={placeholder}
            className="w-full text-sm font-medium text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
            type="text"
            autoComplete="off"
          />
        </div>
      </div>

      {/* Custom Dropdown */}
      {showDropdown && predictions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 md:mt-10 bg-white rounded-[16px] shadow-xl border border-gray-100 py-2 z-50 overflow-hidden">
          {predictions.map((prediction) => (
            <div
              key={prediction.place_id}
              onClick={() =>
                handleSelectPrediction(
                  prediction.place_id,
                  prediction.description
                )
              }
              className="flex items-center gap-4 px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors"
            >
              {/* Icon Container */}
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Image
                  src="/location-icon.svg" // Make sure this icon exists or use a lucide-react icon
                  width={16}
                  height={20}
                  alt="Location"
                  className="opacity-60"
                />
              </div>

              {/* Text Info */}
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-gray-800">
                  {prediction.structured_formatting.main_text}
                </span>
                <span className="text-xs text-gray-500">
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
