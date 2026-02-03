"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import HostHeader from "@/components/common/Header-host";
import { getAPI, putAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";

export default function Listing() {
  const [price, setPrice] = useState(1);
  const [checked, setChecked] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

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

  useEffect(() => {
    const getPropertyDetail = async () => {
      try {
        const res = await getAPI(`${APIS.GET_MY_PROPERTIES}?propertyId=${id}`);
        setPrice(res?.data?.basePrice);
      } catch (error) {
        console.error(error);
      }
    };
    if (id) {
      getPropertyDetail();
    }
  }, [id]);

  const handleNext = async () => {
    const propertyId =
      typeof window !== "undefined" ? localStorage.getItem("propertyId") : null;

    const payload = {
      propertyId: propertyId ? propertyId : id,
      basePrice: price,
      stepCount: 8,
      isOffer: checked,
    };

    try {
      const res = await putAPI(APIS.UPDATE_PROPERTY, payload);

      // if (id) {
      //   router.back();
      // } else {
      router.push(`/become-a-host/few-questions?id=${id}`);
      // router.push("/become-a-host/few-questions");
      // }
    } catch (error) {
      console.error("Failed to submit price", error);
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
              <h2 className="text-[32px] font-bold mt-8 mb-6">
                Price your space
              </h2>
              <p className="light-text-color">
                This will be the night rate of the room
              </p>

              <div className="flex items-center justify-between border border-color-2 p-[24px] rounded-[16px] mt-6">
                <button
                  type="button"
                  onClick={() => decrement(setPrice, price)}
                  className="border-2 border-[#073A56] rounded-full w-[27px] h-[27px] flex items-center justify-center select-none cursor-pointer"
                >
                  <span className="font-semibold text-[30px] text-[#073A56] pt-0.5">
                    -
                  </span>
                </button>
                <span className="text-[48px] font-semibold block w-7 text-center">
                  ${price}
                </span>
                <button
                  type="button"
                  onClick={() => increment(setPrice, price)}
                  className="border-2 border-[#073A56] rounded-full w-[27px] h-[27px] flex items-center justify-center select-none cursor-pointerr"
                >
                  <span className="font-semibold text-[30px] text-[#073A56] pt-0.5">
                    +
                  </span>
                </button>
              </div>

              <p className="flex gap-2 text-sm font-medium mt-4">
                <Image
                  src="/info-blue-icon.svg"
                  alt="Next"
                  width={21}
                  height={21}
                />
                Keep in mind that places like yours in your area are usually
                range from $100 to $125
              </p>

              <div className="bg-[#E1E7EB] flex items-center p-6 gap-2 rounded-[12px] mt-5">
                <input
                  type="checkbox"
                  id="discount"
                  checked={checked}
                  onChange={() => setChecked(!checked)}
                  className="w-4 h-4 rounded border-[#353535] cursor-pointer accent-[#073A56]"
                />
                <label
                  htmlFor="discount"
                  className="flex-1 text-[#121212] cursor-pointer"
                >
                  Offer a 20% discount for your first 3 room to help you get
                  booked faster.
                </label>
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
                  {id ? " Save" : " Next"}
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
              src="/step-nine-img.png"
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
