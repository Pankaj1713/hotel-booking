"use client";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { putAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import { useRouter } from "next/navigation";
import { useState } from "react";
import HostHeader from "@/components/common/Header-host";

export default function Places() {
  const router = useRouter();

  const propertyId =
    typeof window !== "undefined" ? localStorage.getItem("propertyId") : null;

  console.log({ propertyId });

  const [placeType, setPlaceType] = useState<string>("entire-place");

  const placeOptions = [
    { value: "entire-place", label: "An Entire Place" },
    { value: "room", label: "A Room" },
    { value: "shared-room", label: "A Shared Room" },
  ];

  // FETCH EXISTING PROPERTY DETAILS (DYNAMIC)

  // HANDLE NEXT STEP
  const handleNext = async () => {
    if (!propertyId) {
      console.error("No propertyId found!");
      return;
    }

    const payload = {
      propertyId,
      placeType,
      stepCount: 2,
    };

    // console.log({ payload });

    // const res = await putAPI(APIS.UPDATE_PROPERTY, payload);

    // console.log("Response:", res);

    router.push("/become-a-host/rooms-and-guests");
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div>
      <HostHeader />
      <div className="container mx-auto">
        <div className="flex">
          {/* LEFT SIDE CONTENT */}
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h4 className="text-[24px] font-semibold my-8">
                What type of place will guests have?
              </h4>

              {/* STATIC + DYNAMIC RADIO LIST */}
              <div className="flex flex-col gap-3">
                {placeOptions.map((opt) => (
                  <label
                    key={opt.value}
                    className="custom-radio-btn cursor-pointer"
                  >
                    <input
                      type="radio"
                      className="absolute opacity-0"
                      name="placeType"
                      value={opt.value}
                      checked={placeType === opt.value}
                      onChange={() => setPlaceType(opt.value)}
                    />
                    <span
                      className="h-[64px] flex justify-center items-center gap-2 checkmark 
                      text-base font-medium rounded-[64px] border border-color-2 
                      transition-colors duration-300 ease-in-out hover:bg-gray-100"
                    >
                      {opt.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* FOOTER BUTTONS */}
            <div className="sticky xl:absolute bottom-0 left-0 right-0 pb-8 bg-white pr-0 xl:pr-16">
              <div className="border-t border-color-2 pt-4 flex justify-between items-center">
                <Button
                  onClick={handleBack}
                  variant="transparent"
                  className="flex items-center gap-5"
                >
                  <Image
                    src="/chevron-arrow-black-left.svg"
                    alt="Back"
                    width={7}
                    height={11}
                  />
                  Back
                </Button>

                <Button
                  onClick={handleNext}
                  variant="primary"
                  className="flex items-center gap-5"
                >
                  Next
                  <Image
                    src="/chevron-arrow-white-right.svg"
                    alt="Next"
                    width={7}
                    height={11}
                  />
                </Button>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="w-[45%] hidden xl:flex">
            <Image
              src="/step-two-img.png"
              alt="Step"
              className="w-full h-[calc(100vh-90px)] object-cover object-center"
              width={614}
              height={1024}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
