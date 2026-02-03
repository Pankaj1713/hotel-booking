"use client";

import { APIS } from "@/api/endPoints";
import { getAPI, putAPI } from "@/api/services";
import HostHeader from "@/components/common/Header-host";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { AnimatePresence, motion } from "framer-motion";

/* ---------------- TYPES ---------------- */

type Step = "ADDRESS" | "CONFIRM";

type AddressFormValues = {
  street: string;
  flatOrSuite: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

/* ---------------- VALIDATION ---------------- */

const validationSchema = Yup.object({
  street: Yup.string().required("Required"),
  flatOrSuite: Yup.string(),
  city: Yup.string().required("Required"),
  state: Yup.string().required("Required"),
  postalCode: Yup.string().required("Required"),
  country: Yup.string().required("Required"),
});

/* ---------------- COMPONENT ---------------- */

export default function Address() {
  const router = useRouter();
  const addressRef = useRef<HTMLInputElement | null>(null);

  const [address, setAddress] = useState("");
  const [latLng, setLatLng] = useState<any | null>(null);
  const [step, setStep] = useState<Step>("ADDRESS");

  const ADDRESS_FIELDS: {
    name: keyof AddressFormValues;
    placeholder: string;
    optional?: boolean;
  }[] = [
    { name: "street", placeholder: "Street" },
    {
      name: "flatOrSuite",
      placeholder: "Flat, suite etc. (optional)",
      optional: true,
    },
    { name: "city", placeholder: "City" },
    { name: "state", placeholder: "State" },
    { name: "postalCode", placeholder: "Post code" },
    { name: "country", placeholder: "Country/region" },
  ];

  const initialValues = {
    street: "",
    flatOrSuite: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  };

  const searchParams = useSearchParams();
  const propertyId = searchParams.get("id");

  useEffect(() => {
    if (!propertyId) return;

    const getPropertyDetail = async () => {
      try {
        const res = await getAPI(
          `${APIS.GET_MY_PROPERTIES}?propertyId=${propertyId}`
        );

        const location = res?.data?.location;
        if (!location?.coordinates) return;

        const [lng, lat] = location.coordinates;

        setLatLng({ lat, lng });

        if (window.google?.maps) {
          const geocoder = new google.maps.Geocoder();
          geocoder.geocode({ location: { lat, lng } }, (results, status) => {
            if (status === "OK" && results?.[0]) {
              setAddress(results[0].formatted_address);
            }
          });
        }
      } catch (error) {
        console.error(error);
      }
    };

    getPropertyDetail();
  }, [propertyId]);

  const fetchCurrentLocation = () => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      setLatLng({ lat, lng });

      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === "OK" && results?.[0]) {
          setAddress(results[0].formatted_address);
        }
      });
    });
  };

  useEffect(() => {
    fetchCurrentLocation();
  }, []);

  useEffect(() => {
    if (!addressRef.current) return;

    const interval = setInterval(() => {
      if (window.google?.maps?.places) {
        const autocomplete = new google.maps.places.Autocomplete(
          addressRef.current!,
          { types: ["geocode"] }
        );

        autocomplete.addListener("place_changed", () => {
          const place = autocomplete.getPlace();
          if (!place.geometry?.location) return;

          setAddress(place.formatted_address || "");
          setLatLng({
            lat: place.geometry.location.lat(),
            lng: place.geometry.location.lng(),
          });
        });

        clearInterval(interval);
      }
    }, 300);

    return () => clearInterval(interval);
  }, []);

  /* ---------------- STEP HANDLERS ---------------- */

  const handleNext = (e: any) => {
    e.preventDefault();
    if (!address || !latLng) return;
    setStep("CONFIRM");
  };

  const handleBack = () => {
    setStep("ADDRESS");
  };

  /* ---------------- SUBMIT ---------------- */

  const handleSubmit = async (values: AddressFormValues) => {
    try {
      const payload = {
        propertyId,
        stepCount: 4,
        address: values,
        lat: latLng.lat,
        long: latLng.lng,
      };

      await putAPI(APIS.UPDATE_PROPERTY, payload);
      router.push(`/become-a-host/amenities?id=${propertyId}`);
    } catch (error) {
      console.debug(error);
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div>
      <HostHeader onSaveExit={handleNext} />

      <div className="container mx-auto">
        <div className="flex">
          {/* LEFT */}
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              {step === "ADDRESS" && (
                <>
                  <h2 className="text-[32px] font-bold my-8">
                    Where is your place located?
                  </h2>

                  <div className="space-y-4">
                    <input
                      ref={addressRef}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="form-control"
                      placeholder="Enter your address"
                    />

                    <div
                      className="relative cursor-pointer"
                      onClick={fetchCurrentLocation}
                    >
                      <input
                        className="form-control !pl-17 cursor-pointer"
                        placeholder="Use my current location"
                        readOnly
                      />
                      <i className="absolute left-4 top-0 bottom-0 my-auto bg-[#073A56] w-[40px] h-[40px] rounded-full flex justify-center items-center">
                        <Image
                          src="/location-icon3.svg"
                          alt="Location"
                          width={17}
                          height={17}
                        />
                      </i>
                    </div>
                  </div>
                </>
              )}

              {step === "CONFIRM" && (
                <>
                  <h2 className="text-[32px] font-bold my-8">
                    Confirm your address
                  </h2>

                  <Formik
                    enableReinitialize
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                    validateOnMount={false} // Don't validate when component appears
                    validateOnChange={false} // Don't show errors while typing initially
                    validateOnBlur={true}
                  >
                    {({ errors, touched }) => (
                      <Form id="confirmAddressForm" className="space-y-2">
                        {ADDRESS_FIELDS.map(
                          ({ name, placeholder, optional }) => (
                            <div key={name}>
                              <Field
                                name={name}
                                className={`form-control transition ${
                                  errors[name] && touched[name]
                                    ? "!border-red-500 !focus:border-red-500 !focus:ring-red-500"
                                    : ""
                                }`}
                                placeholder={placeholder}
                              />

                              {/* Animated Error (only if NOT optional) */}
                              <div className="h-4 mt-1 overflow-hidden">
                                <AnimatePresence mode="wait" initial={false}>
                                  {errors[name] && touched[name] && (
                                    <motion.div
                                      initial={{ opacity: 0, y: -5 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: -5 }}
                                      transition={{ duration: 0.2 }}
                                      className="text-red-500 text-sm"
                                    >
                                      {errors[name]}
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            </div>
                          )
                        )}
                      </Form>
                    )}
                  </Formik>
                </>
              )}
            </div>

            {/* FOOTER */}
            <div className="sticky xl:absolute bottom-0 left-0 right-0 pb-8 bg-white pr-0 xl:pr-16">
              <div className="border-t border-color-2 pt-4 flex justify-between items-center">
                {step === "ADDRESS" ? (
                  <>
                    <Button
                      variant="transparent"
                      onClick={() => router.back()}
                      type="button"
                    >
                      Back
                    </Button>
                    <Button
                      variant="primary"
                      onClick={handleNext}
                      type="button"
                    >
                      Next
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="transparent" onClick={handleBack}>
                      Back
                    </Button>
                    <Button
                      variant="primary"
                      type="submit"
                      form="confirmAddressForm"
                    >
                      {propertyId ? " Save" : " Next"}
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT MAP */}
          <div className="w-[45%] hidden xl:flex">
            {latLng ? (
              <iframe
                className="w-full h-[calc(100vh-90px)]"
                src={`https://www.google.com/maps?q=${latLng.lat},${latLng.lng}&z=15&output=embed`}
                loading="lazy"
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
