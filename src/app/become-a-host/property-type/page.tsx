"use client";

import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function PropertyType() {
  const router = useRouter();

  const handleNext = () => {
    router.push("/become-a-host/places");
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div>
      <div className="container mx-auto">
        <div className="flex">
          <div className="w-full xl:w-[55%] relative ">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                What kind of place will you host?
              </h2>

              <div className="grid grid-cols-2 gap-3">
                <label className="custom-radio-btn cursor-pointer">
                  <input
                    className="absolute opacity-0"
                    type="radio"
                    defaultChecked
                    name="radio"
                  />
                  <span className="h-[64px] gap-2 flex justify-center items-center checkmark text-base font-medium rounded-[64px] border border-color-2 transition-colors duration-300 ease-in-out hover:bg-gray-100">
                    <i>
                      <Image
                        src="/home-black-icon.svg"
                        alt="Icon"
                        width={24}
                        height={23}
                      />
                    </i>{" "}
                    House
                  </span>
                </label>
                <label className="custom-radio-btn cursor-pointer">
                  <input
                    className="absolute opacity-0"
                    type="radio"
                    name="radio"
                  />
                  <span className="h-[64px]  gap-2 flex justify-center items-center checkmark text-base font-medium rounded-[64px] border border-color-2 transition-colors duration-300 ease-in-out hover:bg-gray-100">
                    <i>
                      <Image
                        src="/apartment-black-icon.svg"
                        alt="Icon"
                        width={22}
                        height={22}
                      />
                    </i>
                    Apartment
                  </span>
                </label>
                <label className="custom-radio-btn cursor-pointer">
                  <input
                    className="absolute opacity-0"
                    type="radio"
                    name="radio"
                  />
                  <span className="h-[64px]  gap-2 flex justify-center items-center checkmark text-base font-medium rounded-[64px] border border-color-2 transition-colors duration-300 ease-in-out hover:bg-gray-100">
                    <i>
                      <Image
                        src="/ghouse-black-icon.svg"
                        alt="Icon"
                        width={24}
                        height={24}
                      />
                    </i>
                    Guesthouse
                  </span>
                </label>

                <label className="custom-radio-btn cursor-pointer">
                  <input
                    className="absolute opacity-0"
                    type="radio"
                    name="radio"
                  />
                  <span className="h-[64px] gap-2 flex justify-center items-center checkmark text-base font-medium rounded-[64px] border border-color-2 transition-colors duration-300 ease-in-out hover:bg-gray-100">
                    <i>
                      <Image
                        src="/hotel-black-icon.svg"
                        alt="Icon"
                        width={24}
                        height={24}
                      />
                    </i>
                    Guesthouse
                  </span>
                </label>

                <label className="custom-radio-btn cursor-pointer">
                  <input
                    className="absolute opacity-0"
                    type="radio"
                    name="radio"
                  />
                  <span className="h-[64px]  gap-2 flex justify-center items-center checkmark text-base font-medium rounded-[64px] border border-color-2 transition-colors duration-300 ease-in-out hover:bg-gray-100">
                    <i>
                      <Image
                        src="/dom-black-icon.svg"
                        alt="Icon"
                        width={24}
                        height={24}
                      />
                    </i>
                    Dom
                  </span>
                </label>

                <label className="custom-radio-btn cursor-pointer">
                  <input
                    className="absolute opacity-0"
                    type="radio"
                    name="radio"
                  />
                  <span className="h-[64px] gap-2 flex justify-center items-center checkmark text-base font-medium rounded-[64px] border border-color-2 transition-colors duration-300 ease-in-out hover:bg-gray-100">
                    <i>
                      <Image
                        src="/cabin-black-icon.svg"
                        alt="Icon"
                        width={24}
                        height={23}
                      />
                    </i>
                    Cabin
                  </span>
                </label>
              </div>
            </div>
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
          <div className="w-[45%] hidden xl:flex ">
            <Image
              src="/step-two-img.png"
              alt="Icon"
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
