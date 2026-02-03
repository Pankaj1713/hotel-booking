"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import HostHeader from "@/components/common/Header-host";
import { getAPI, putAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";

export default function RoomsAndGuests() {
  const [guestCapacity, setGuestCapacity] = useState(1);
  const [bedrooms, setbedrooms] = useState(1);
  const [beds, setbeds] = useState(1);
  const [bathrooms, setBathrooms] = useState(1);
  const [nanniesOrDriversRoom, setNanniesOrDriversRoom] = useState(1);

  const router = useRouter();

  const searchParams = useSearchParams();
  const propertyId = searchParams.get("id");
  const type = searchParams.get("type");

  useEffect(() => {
    const getPropertyDetail = async () => {
      try {
        const res = await getAPI(
          `${APIS.GET_MY_PROPERTIES}?propertyId=${propertyId}`
        );
        setGuestCapacity(res?.data?.guestCapacity);
        setbedrooms(res?.data?.bedrooms);
        setbeds(res?.data?.beds);
        setBathrooms(res?.data?.bathrooms);
        setNanniesOrDriversRoom(res?.data?.nanniesOrDriversRoom);
      } catch (error) {
        console.error(error);
      }
    };
    if (propertyId) {
      getPropertyDetail();
    }
  }, [propertyId]);

  const decrement = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    value: number
  ) => {
    if (value > 1) setter(value - 1);
  };

  const increment = (
    setter: React.Dispatch<React.SetStateAction<number>>,
    value: number
  ) => {
    setter(value + 1);
  };

  const handleNext = async () => {
    const payload = {
      propertyId,
      guestCapacity,
      bedrooms,
      beds,
      bathrooms,
      nanniesOrDriversRoom,
      stepCount: 3,
    };

    try {
      await putAPI(APIS.UPDATE_PROPERTY, payload);

      if (type) {
        router.back();
      } else {
        router.push(`/become-a-host/address?id=${propertyId}`);
      }
    } catch (error) {
      console.error("Submission failed:", error);
    }
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div>
      <HostHeader onSaveExit={handleNext} />
      <div className="container mx-auto">
        <div className="flex">
          {/* Left Section */}
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                How many guests would you like to welcome?
              </h2>

              <div className="space-y-4 text-base">
                {/* guests */}
                <div className="flex justify-between items-center border-b-1 border-color-2 pb-4">
                  <span className="font-medium">Number of Guests</span>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => decrement(setGuestCapacity, guestCapacity)}
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      −
                    </button>
                    <span className="text-sm block w-7 text-center">
                      {guestCapacity}
                    </span>
                    <button
                      type="button"
                      onClick={() => increment(setGuestCapacity, guestCapacity)}
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* bedrooms */}
                <div className="flex justify-between items-center border-b-1 border-color-2 pb-4">
                  <span className="font-medium">Number of Bedrooms</span>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => decrement(setbedrooms, bedrooms)}
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      −
                    </button>
                    <span className="text-sm block w-7 text-center">
                      {bedrooms}
                    </span>
                    <button
                      type="button"
                      onClick={() => increment(setbedrooms, bedrooms)}
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* beds */}
                <div className="flex justify-between items-center border-b-1 border-color-2 pb-4">
                  <span className="font-medium">Number of Beds</span>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => decrement(setbeds, beds)}
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      −
                    </button>
                    <span className="text-sm block w-7 text-center">
                      {beds}
                    </span>
                    <button
                      type="button"
                      onClick={() => increment(setbeds, beds)}
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Bathrooms */}
                <div className="flex justify-between items-center border-b-1 border-color-2 pb-4">
                  <span className="font-medium">Bathrooms</span>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() => decrement(setBathrooms, bathrooms)}
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      −
                    </button>
                    <span className="text-sm block w-7 text-center">
                      {bathrooms}
                    </span>
                    <button
                      type="button"
                      onClick={() => increment(setBathrooms, bathrooms)}
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Nannies/Drivers Room */}
                <div className="flex justify-between items-center">
                  <span className="font-medium">Nannies/Drivers Room</span>
                  <div className="flex items-center space-x-3">
                    <button
                      type="button"
                      onClick={() =>
                        decrement(setNanniesOrDriversRoom, nanniesOrDriversRoom)
                      }
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      −
                    </button>
                    <span className="text-sm block w-7 text-center">
                      {nanniesOrDriversRoom}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        increment(setNanniesOrDriversRoom, nanniesOrDriversRoom)
                      }
                      className="border border-color rounded-full w-8 h-8 flex items-center justify-center text-lg select-none cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Private Bathrooms */}
              <div className="mt-8">
                <label className="text-[20px] font-bold mb-6 block">
                  Are any of these bathrooms private?
                </label>
                <div className="flex flex-col gap-3">
                  <label className="custom-radio-btn cursor-pointer relative">
                    <input
                      className="absolute opacity-0"
                      type="radio"
                      name="private-bathroom"
                    />
                    <span className="h-[64px] gap-2 flex justify-center items-center checkmark text-base font-medium rounded-[64px] border border-color-2 transition-colors duration-300 ease-in-out hover:bg-gray-100">
                      Yes
                    </span>
                  </label>
                  <label className="custom-radio-btn cursor-pointer relative">
                    <input
                      className="absolute opacity-0"
                      type="radio"
                      name="private-bathroom"
                    />
                    <span className="h-[64px] gap-2 flex justify-center items-center checkmark text-base font-medium rounded-[64px] border border-color-2 transition-colors duration-300 ease-in-out hover:bg-gray-100">
                      No
                    </span>
                  </label>
                </div>
              </div>
            </div>

            {/* Bottom Buttons */}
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
                  className="flex items-center gap-5"
                  onClick={handleNext}
                  variant="primary"
                >
                  {type ? " Save" : " Next"}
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

          {/* Right Section Image */}
          <div className="w-[45%] hidden xl:flex">
            <Image
              src="/step-four-img.png"
              alt="Step illustration"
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
