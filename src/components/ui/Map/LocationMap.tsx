"use client";

import React, { useMemo } from "react";
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "420px", // Matches your h-[420px]
  borderRadius: "16px",
};

interface LocationMapProps {
  lat: number;
  lng: number;
}

const LocationMap: React.FC<LocationMapProps> = ({ lat, lng }) => {
  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  const center = useMemo(() => ({ lat, lng }), [lat, lng]);

  if (!isLoaded) {
    return (
      <div className="w-full h-[420px] bg-gray-100 animate-pulse rounded-[16px] flex items-center justify-center text-gray-400">
        Loading Map...
      </div>
    );
  }

  return (
    <div className="rounded-[16px] overflow-hidden border border-gray-200 shadow-sm">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={center}
        zoom={15} // Closer zoom for details view
        options={{
          disableDefaultUI: false, // Keep default UI or set to true to hide controls
          zoomControl: true,
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
        }}
      >
        {/* Simple Red Pin for the location */}
        <Marker position={center} />
      </GoogleMap>
    </div>
  );
};

export default LocationMap;
