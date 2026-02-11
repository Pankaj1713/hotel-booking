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
  const searchParams = useSearchParams();
  const propertyId = searchParams.get("id");
  const type = searchParams.get("type");

  const [address, setAddress] = useState("");
  const [latLng, setLatLng] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [step, setStep] = useState<Step>("ADDRESS");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasLoadedInitial, setHasLoadedInitial] = useState(false);

  const [formValues, setFormValues] = useState<AddressFormValues>({
    street: "",
    flatOrSuite: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  const ADDRESS_FIELDS: {
    name: keyof AddressFormValues;
    placeholder: string;
  }[] = [
    { name: "street", placeholder: "Street" },
    { name: "flatOrSuite", placeholder: "Flat, suite etc. (optional)" },
    { name: "city", placeholder: "City" },
    { name: "state", placeholder: "State" },
    { name: "postalCode", placeholder: "Post code" },
    { name: "country", placeholder: "Country/region" },
  ];

  /* ---------------- HELPERS ---------------- */

  const getAddressFromCoords = (lat: number, lng: number) => {
    if (typeof window !== "undefined" && window.google?.maps) {
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ location: { lat, lng } }, (results, status) => {
        if (status === "OK" && results?.[0]) {
          setAddress(results[0].formatted_address);
        }
      });
    }
  };

  const fetchCurrentLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      setLatLng({ lat, lng });
      getAddressFromCoords(lat, lng);
    });
  };

  /* ---------------- EFFECTS ---------------- */

  // Load Initial Data once
  useEffect(() => {
    if (!propertyId || hasLoadedInitial) return;

    const getPropertyDetail = async () => {
      try {
        const res = await getAPI(
          `${APIS.GET_MY_PROPERTIES}?propertyId=${propertyId}`
        );
        const location = res?.data?.location;
        if (location?.coordinates) {
          const [lng, lat] = location.coordinates;
          setLatLng({ lat, lng });
          getAddressFromCoords(lat, lng);
        }

        if (res?.data?.address) {
          setFormValues({
            street: res.data.address.street || "",
            flatOrSuite: res.data.address.flatOrSuite || "",
            city: res.data.address.city || "",
            state: res.data.address.state || "",
            postalCode: res.data.address.postalCode || "",
            country: res.data.address.country || "",
          });
          setHasLoadedInitial(true);
        }
      } catch (error) {
        console.error(error);
      }
    };
    getPropertyDetail();
  }, [propertyId, hasLoadedInitial]);

  // Autocomplete Setup
  useEffect(() => {
    if (!addressRef.current) return;
    const interval = setInterval(() => {
      if (typeof window !== "undefined" && window.google?.maps?.places) {
        const autocomplete = new google.maps.places.Autocomplete(
          addressRef.current!,
          {
            types: ["geocode"],
          }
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
    }, 500);
    return () => clearInterval(interval);
  }, []);

  /* ---------------- HANDLERS ---------------- */

  const handleGoToConfirm = () => {
    if (!address || !latLng) {
      alert("Please select a location.");
      return;
    }
    setStep("CONFIRM");
  };

  const handleSubmit = async (values: AddressFormValues) => {
    if (step !== "CONFIRM") return;

    setIsSubmitting(true);
    try {
      const payload = {
        propertyId,
        stepCount: 4,
        address: values,
        lat: latLng?.lat,
        long: latLng?.lng,
      };

      await putAPI(APIS.UPDATE_PROPERTY, payload);

      if (type) {
        router.back();
      } else {
        router.push(`/become-a-host/amenities?id=${propertyId}`);
      }
    } catch (error) {
      console.error("Submit Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <HostHeader
        onSaveExit={() => {
          const form = document.getElementById(
            "confirmAddressForm"
          ) as HTMLFormElement;
          form?.requestSubmit();
        }}
      />

      <div className="container mx-auto px-4">
        <div className="flex flex-col xl:flex-row gap-0 xl:gap-10">
          {/* LEFT: CONTENT */}
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-20 pr-0 xl:pr-10">
              <AnimatePresence mode="wait">
                {step === "ADDRESS" ? (
                  <motion.div
                    key="address-step"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <h2 className="text-[32px] font-bold my-8 text-[#073A56]">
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
                          className="form-control !pl-14 cursor-pointer"
                          placeholder="Use my current location"
                          readOnly
                        />
                        <span className="absolute left-2 top-0 bottom-0 my-auto bg-[#073A56] w-10 h-10 rounded-full flex justify-center items-center">
                          <Image
                            src="/location-icon3.svg"
                            alt="Icon"
                            width={17}
                            height={17}
                          />
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="confirm-step"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h2 className="text-[32px] font-bold my-8 text-[#073A56]">
                      Confirm your address
                    </h2>
                    <Formik
                      enableReinitialize={false}
                      initialValues={formValues}
                      validationSchema={validationSchema}
                      onSubmit={handleSubmit}
                    >
                      {({ errors, touched }) => (
                        <Form id="confirmAddressForm" className="space-y-2">
                          {ADDRESS_FIELDS.map(({ name, placeholder }) => (
                            <div key={name} className="flex flex-col">
                              <Field
                                name={name}
                                className={`form-control ${
                                  errors[name] && touched[name]
                                    ? "border-red-500"
                                    : ""
                                }`}
                                placeholder={placeholder}
                              />
                              <div className="h-5">
                                {errors[name] && touched[name] && (
                                  <span className="text-red-500 text-xs mt-1">
                                    {errors[name]}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </Form>
                      )}
                    </Formik>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* FOOTER */}
            <div className="sticky xl:absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 py-6 pr-0 xl:pr-10 z-20">
              <div className="flex justify-between items-center">
                <Button
                  variant="transparent"
                  onClick={() =>
                    step === "CONFIRM" ? setStep("ADDRESS") : router.back()
                  }
                >
                  Back
                </Button>

                {step === "ADDRESS" ? (
                  <Button variant="primary" onClick={handleGoToConfirm}>
                    Next
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    type="submit"
                    form="confirmAddressForm"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Saving..." : type ? "Save" : "Next"}
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: MAP */}
          <div className="w-[45%] hidden xl:flex border-l border-gray-50">
            {latLng ? (
              <iframe
                className="w-full h-[calc(100vh-90px)]"
                src={`https://maps.google.com/maps?q=${latLng.lat},${latLng.lng}&z=15&output=embed`}
                loading="lazy"
              />
            ) : (
              <div className="w-full h-full bg-gray-50 flex items-center justify-center text-gray-400">
                Select a location to preview map
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
