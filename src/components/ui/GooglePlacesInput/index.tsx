"use client";

import { useEffect, useRef } from "react";

interface Props {
  value: string;
  onChange: (val: string) => void;
  onSelect: (place: google.maps.places.PlaceResult) => void;
  placeholder?: string;
}

export default function GooglePlacesInput({
  value,
  onChange,
  onSelect,
  placeholder = "Destination",
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!window.google || !inputRef.current) return;

    const autocomplete = new google.maps.places.Autocomplete(
      inputRef.current!,
      {
        fields: ["formatted_address", "geometry", "name"],
        types: ["geocode"], // or ["(cities)"] for cities only
      }
    );

    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      onSelect(place);
    });
  }, []);

  return (
    <input
      ref={inputRef}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="rounded-[9px] border h-[60px] px-[16px] pe-12 w-full"
      type="text"
    />
  );
}
