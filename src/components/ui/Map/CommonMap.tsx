"use client";

import React, { useState, useMemo, useEffect, useCallback } from "react";
import Image from "next/image";
import { GoogleMap, useJsApiLoader, OverlayView } from "@react-google-maps/api";
import { useRouter } from "next/navigation";
import { Maximize2, X } from "lucide-react";

// --- TYPES ---
interface Property {
  _id: string;
  title: string;
  photos: { url: string; type: string }[];
  basePrice: number;
  rating: number;
  location: {
    type: string;
    coordinates: [number, number];
  };
}

interface CommonMapProps {
  properties: Property[];
  center: { lat: number; lng: number };
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
}

// --- STYLES ---
const mapStyles = [
  {
    featureType: "poi",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
  {
    featureType: "transit",
    elementType: "labels",
    stylers: [{ visibility: "off" }],
  },
];

const containerStyle = {
  width: "100%",
  height: "100%",
  borderRadius: "32px",
  overflow: "hidden",
  position: "relative" as "relative",
};

const HEADER_HEIGHT = 80;

const fullScreenStyle = {
  position: "fixed" as const,
  top: `${HEADER_HEIGHT}px`,
  left: 0,
  width: "100vw",
  height: `calc(100vh - ${HEADER_HEIGHT}px)`,
  zIndex: 99999,
  borderRadius: 0,
  backgroundColor: "white",
};
const priceMarkerStyle: React.CSSProperties = {
  backgroundColor: "#073A56",
  color: "white",
  padding: "8px 12px",
  borderRadius: "24px",
  fontSize: "14px",
  fontWeight: "bold",
  boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.3)",
  cursor: "pointer",
  whiteSpace: "nowrap",
  textAlign: "center",
  transition: "all 0.2s ease-in-out",
};

const CommonMap: React.FC<CommonMapProps> = ({
  properties,
  center,
  hoveredId,
  setHoveredId,
}) => {
  const router = useRouter();
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [mapRef, setMapRef] = useState<google.maps.Map | null>(null);

  const { isLoaded } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    libraries: ["places"],
  });

  // Dynamic Center Logic
  const dynamicCenter = useMemo(() => {
    if (center.lat !== 0 && center.lng !== 0) {
      return center;
    }
    const validProp = properties.find(
      (p) => p.location.coordinates[1] !== 0 && p.location.coordinates[0] !== 0
    );
    if (validProp) {
      return {
        lat: validProp.location.coordinates[1],
        lng: validProp.location.coordinates[0],
      };
    }
    return { lat: 30.9042, lng: 77.1025 };
  }, [center, properties]);

  // Fit Bounds Logic
  useEffect(() => {
    if (mapRef && properties.length > 0 && !isFullScreen) {
      const bounds = new window.google.maps.LatLngBounds();
      let hasValidCoords = false;
      properties.forEach((prop) => {
        const lat = prop.location.coordinates[1];
        const lng = prop.location.coordinates[0];
        if (lat !== 0 && lng !== 0) {
          bounds.extend({ lat, lng });
          hasValidCoords = true;
        }
      });
      if (hasValidCoords) {
        mapRef.fitBounds(bounds);
      }
    }
  }, [mapRef, properties, isFullScreen]);

  const onLoad = useCallback((map: google.maps.Map) => {
    setMapRef(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMapRef(null);
  }, []);

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400 animate-pulse rounded-[32px]">
        Loading Map...
      </div>
    );
  }

  return (
    <div
      style={isFullScreen ? fullScreenStyle : containerStyle}
      className="transition-all duration-300 bg-white"
    >
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "100%" }}
        center={dynamicCenter}
        zoom={12}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={{
          disableDefaultUI: false,
          zoomControl: true,
          streetViewControl: false,
          mapTypeControl: false,
          fullscreenControl: false,
          clickableIcons: false,
          styles: mapStyles,
        }}
      >
        {properties.map((item) => {
          const lat = item.location.coordinates[1];
          const lng = item.location.coordinates[0];

          if (lat === 0 && lng === 0) return null;

          const isHovered = hoveredId === item._id;
          const rawImage = item?.photos?.[0]?.url;
          const validImage =
            rawImage && !rawImage.includes("example.com")
              ? rawImage
              : "/product.png";

          return (
            <OverlayView
              key={item._id}
              position={{ lat, lng }}
              mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            >
              <div
                style={{
                  position: "absolute",
                  transform: "translate(-50%, -100%)",
                  zIndex: isHovered ? 200 : 1,
                }}
                onMouseEnter={() => setHoveredId(item._id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Tooltip Card */}
                {isHovered && (
                  <div
                    className="absolute bottom-[50px] left-1/2 -translate-x-1/2 bg-white rounded-xl shadow-2xl p-2 w-[240px] z-[300] border border-gray-100 cursor-pointer transition-opacity duration-200"
                    onClick={(e) => {
                      e.stopPropagation();
                      router.push(`/details/${item._id}`);
                    }}
                  >
                    <div className="relative h-[140px] w-full rounded-lg overflow-hidden mb-2">
                      <Image
                        src={validImage}
                        alt={item.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="px-2 pb-1">
                      <h3 className="font-bold text-sm text-gray-900 truncate">
                        {item.title}
                      </h3>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-[#073A56] font-extrabold text-base">
                          ${item.basePrice}
                          <span className="text-xs font-normal text-gray-500">
                            /night
                          </span>
                        </span>
                        <div className="flex items-center gap-1 bg-gray-50 px-1.5 py-0.5 rounded">
                          <span className="text-yellow-500 text-xs">★</span>
                          <span className="text-xs font-medium text-gray-700">
                            {item.rating > 0 ? item.rating : "New"}
                          </span>
                        </div>
                      </div>
                    </div>
                    {/* Arrow */}
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white transform rotate-45 border-r border-b border-gray-100 shadow-sm"></div>
                  </div>
                )}

                {/* Price Marker */}
                <div
                  onClick={() => router.push(`/details/${item._id}`)}
                  style={{
                    ...priceMarkerStyle,
                    backgroundColor: isHovered ? "white" : "#073A56",
                    color: isHovered ? "#073A56" : "white",
                    transform: isHovered ? "scale(1.1)" : "scale(1)",
                    border: isHovered
                      ? "2px solid #073A56"
                      : "2px solid transparent",
                  }}
                >
                  ${item.basePrice}
                </div>
              </div>
            </OverlayView>
          );
        })}
      </GoogleMap>

      <button
        type="button"
        onClick={() => setIsFullScreen(!isFullScreen)}
        className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-xl hover:bg-gray-100 transition-colors flex items-center justify-center z-[100000] border border-gray-200"
        title={isFullScreen ? "Close Full Screen" : "View Full Screen"}
      >
        {isFullScreen ? (
          <X className="w-6 h-6 text-[#073A56]" />
        ) : (
          <Maximize2 className="w-5 h-5 text-[#073A56]" />
        )}
      </button>
    </div>
  );
};

export default CommonMap;
