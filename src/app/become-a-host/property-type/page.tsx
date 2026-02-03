"use client";

import { APIS } from "@/api/endPoints";
import { getAPI, postAPI, putAPI } from "@/api/services";
import HostHeader from "@/components/common/Header-host";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PropertyType() {
  const router = useRouter();
  const [placeCategory, setPlaceCategory] = useState<string>("House");

  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const type = searchParams.get("type");

  useEffect(() => {
    const getPropertyDetail = async () => {
      try {
        const res = await getAPI(`${APIS.GET_MY_PROPERTIES}?propertyId=${id}`);
        setPlaceCategory(res?.data?.placeCategory);
      } catch (error) {
        console.error(error);
      }
    };
    if (id) {
      getPropertyDetail();
    }
  }, [id]);

  const PROPERTY_TYPES = [
    { label: "House", icon: "/home-black-icon.svg" },
    { label: "Apartment", icon: "/apartment-black-icon.svg" },
    { label: "Guesthouse", icon: "/ghouse-black-icon.svg" },
    { label: "Hotel", icon: "/hotel-black-icon.svg" },
    { label: "Dom", icon: "/dom-black-icon.svg" },
    { label: "Cabin", icon: "/cabin-black-icon.svg" },
  ];

  const handleNext = async () => {
    try {
      let propertyId = id;

      const payload = {
        placeCategory,
        stepCount: 1,
      };

      if (propertyId) {
        await putAPI(APIS.UPDATE_PROPERTY, {
          ...payload,
          propertyId,
        });
      } else {
        const res = await postAPI(APIS.CREATE_PROPERTY, payload);
        propertyId = res?.data?._id;
      }

      if (type) {
        router.back();
      } else {
        router.push(`/become-a-host/places?id=${propertyId}`);
      }
    } catch (error) {
      console.error("Failed to handle next step", error);
    }
  };

  const handleBack = () => router.back();

  return (
    <div>
      <HostHeader onSaveExit={handleNext} />
      <div className="container mx-auto">
        <div className="flex">
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                What kind of place will you host?
              </h2>

              {/* Dynamic Property Type List */}
              <div className="grid grid-cols-2 gap-3">
                {PROPERTY_TYPES.map((item) => (
                  <label
                    key={item.label}
                    className="custom-radio-btn cursor-pointer"
                  >
                    <input
                      className="absolute opacity-0"
                      type="radio"
                      name="placeCategory"
                      value={item.label}
                      checked={placeCategory === item.label}
                      onChange={() => setPlaceCategory(item.label)}
                    />

                    <span
                      className={`
                        h-[64px] gap-2 flex justify-center items-center checkmark 
                        text-base font-medium rounded-[64px]
                        border border-color-2 transition-colors duration-300 ease-in-out
                        hover:bg-gray-100
                        ${placeCategory === item.label ? "bg-gray-100" : ""}
                      `}
                    >
                      <i>
                        <Image
                          src={item.icon}
                          alt="Icon"
                          width={24}
                          height={24}
                        />
                      </i>
                      {item.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Footer */}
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

          <div className="w-[45%] hidden xl:flex">
            <Image
              src="/step-two-img.png"
              alt="Step Image"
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
