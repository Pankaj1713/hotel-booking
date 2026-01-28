"use client";

import HostHeader from "@/components/common/Header-host";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type LatLng = {
  lat: number;
  lng: number;
};

export default function Address() {
  const router = useRouter();

  const addressRef = useRef<HTMLInputElement | null>(null);

  const [address, setAddress] = useState<string>("");
  const [latLng, setLatLng] = useState<LatLng | null>(null);

  // ✅ Initialize Google Places Autocomplete
  useEffect(() => {
    if (!addressRef.current) return;

    const interval = setInterval(() => {
      if (window.google && window.google.maps && window.google.maps.places) {
        const autocomplete = new google.maps.places.Autocomplete(
          addressRef.current!,
          { types: ["geocode"] }
        );

        autocomplete.addListener("place_changed", () => {
          const place = autocomplete.getPlace();

          if (!place.geometry || !place.geometry.location) return;

          const lat = place.geometry.location.lat();
          const lng = place.geometry.location.lng();

          setAddress(place.formatted_address ?? "");
          setLatLng({ lat, lng });
        });

        clearInterval(interval);
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  // ✅ Use Current Location
  const handleCurrentLocation = (): void => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position: GeolocationPosition) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setLatLng({ lat, lng });

        const geocoder = new google.maps.Geocoder();
        geocoder.geocode(
          { location: { lat, lng } },
          (
            results: google.maps.GeocoderResult[] | null,
            status: google.maps.GeocoderStatus
          ) => {
            if (status === "OK" && results && results[0]) {
              setAddress(results[0].formatted_address);
            }
          }
        );
      }
    );
  };

  const handleNext = (): void => {
    router.push("/become-a-host/amenities");
  };

  return (
    <div>
      <HostHeader />

      <div className="container mx-auto">
        <div className="flex">
          {/* LEFT */}
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                Where is your place located?
              </h2>

              <div className="space-y-4">
                {/* Address input */}
                <input
                  ref={addressRef}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="form-control"
                  type="text"
                  placeholder="Enter your address"
                />

                {/* Current location */}
                <div
                  className="relative cursor-pointer"
                  onClick={handleCurrentLocation}
                >
                  <input
                    className="form-control !pl-17 cursor-pointer"
                    type="text"
                    placeholder="Use my current location"
                    readOnly
                  />

                  <i className="absolute my-auto left-4 top-0 bottom-0 bg-[#073A56] w-[40px] h-[40px] rounded-full flex justify-center items-center">
                    <Image
                      src="/location-icon3.svg"
                      alt="Location"
                      width={17}
                      height={17}
                    />
                  </i>
                </div>
              </div>
            </div>

            {/* FOOTER */}
            <div className="sticky xl:absolute bottom-0 left-0 right-0 pb-8 bg-white pr-0 xl:pr-16">
              <div className="border-t border-color-2 pt-4 flex justify-between items-center">
                <Button variant="transparent" onClick={() => router.back()}>
                  Back
                </Button>

                <Button variant="primary" onClick={handleNext}>
                  Next
                </Button>
              </div>
            </div>
          </div>

          {/* RIGHT MAP */}
          <div className="w-[45%] hidden xl:flex">
            {latLng ? (
              <iframe
                className="w-full h-[calc(100vh-90px)]"
                loading="lazy"
                src={`https://www.google.com/maps?q=${latLng.lat},${latLng.lng}&z=15&output=embed`}
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                Select a location
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
