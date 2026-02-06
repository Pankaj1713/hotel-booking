"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button";
import HostHeader from "@/components/common/Header-host";
import { getAPI, putAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";

interface AccordionProps {
  title: string;
  options: string[];
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
}

const Accordion = ({
  title,
  options,
  selected,
  setSelected,
}: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(selected.length > 0);

  useEffect(() => {
    if (selected.length > 0) {
      setIsOpen(true);
    }
  }, [selected]);

  const handleCheckboxChange = (option: string) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="rounded-[20px] mb-4 p-6 border border-color-2">
      {/* Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full text-left font-semibold text-[20px]"
      >
        {title}
        <ChevronDown
          className={`w-5.5 h-5.5 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Expandable Section */}
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 mt-4"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-6">
            {options.map((option) => (
              <label
                key={option}
                className="flex items-center gap-3 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selected.includes(option)}
                  onChange={() => handleCheckboxChange(option)}
                  className="w-[18px] h-[18px] cursor-pointer"
                  style={{ accentColor: "#073A56" }}
                />
                {option}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Amenities() {
  const [standoutAmenities, setStandoutAmenities] = useState<string[]>([]);
  const [guestFavorites, setGuestFavourites] = useState<string[]>([]);
  const [safetyItems, setSafetyItems] = useState<string[]>([]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const type = searchParams.get("type");

  useEffect(() => {
    const getPropertyDetail = async () => {
      try {
        const res = await getAPI(`${APIS.GET_MY_PROPERTIES}?propertyId=${id}`);
        setStandoutAmenities(res?.data?.amenities?.standoutAmenities || []);
        setSafetyItems(res?.data?.amenities?.safetyItems || []);
        setGuestFavourites(res?.data?.amenities?.guestFavorites || []);
      } catch (error) {
        console.error(error);
      }
    };
    getPropertyDetail();
  }, [id]);

  const handleNext = async () => {
    const payload = {
      propertyId: id,
      amenities: {
        standoutAmenities,
        guestFavorites,
        safetyItems,
      },
      stepCount: 5,
    };

    try {
      await putAPI(APIS.UPDATE_PROPERTY, payload);

      if (type) {
        router.back();
      } else {
        router.push(`/become-a-host/property-photos?id=${id}`);
      }
    } catch (error) {
      console.error("Failed to submit amenities", error);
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
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                What amenities do you offer?
              </h2>

              <div className="space-y-2">
                <Accordion
                  title="Standout Amenities"
                  options={[
                    "Pool",
                    "Hot Tub",
                    "Patio",
                    "BBQ Grill",
                    "Fire Pit",
                    "Pool Table",
                    "Indoor Fireplace",
                    "Outdoor Dinning Area",
                    "Exercise Equipment",
                  ]}
                  selected={standoutAmenities}
                  setSelected={setStandoutAmenities}
                />
                <Accordion
                  title="Guests Favourite"
                  options={[
                    "Wifi",
                    "TV",
                    "Kitchen",
                    "Washing Machine",
                    "Free Parking in Premises",
                    "Paid Parking in Premises",
                    "Air Conditioning",
                    "Dedicated Workspace",
                    "Outdoor Shower",
                  ]}
                  selected={guestFavorites}
                  setSelected={setGuestFavourites}
                />
                <Accordion
                  title="Safety Items"
                  options={[
                    "Smoke Alarm",
                    "First-Aid Kit",
                    "Carbon Monoxide Alarm",
                    "Fire Extinguisher",
                  ]}
                  selected={safetyItems}
                  setSelected={setSafetyItems}
                />
              </div>
            </div>

            {/* Bottom Sticky Button */}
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

          {/* Right Side Image */}
          <div className="w-[45%] hidden xl:flex">
            <Image
              src="/step-six-img.png"
              alt="Side Image"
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
