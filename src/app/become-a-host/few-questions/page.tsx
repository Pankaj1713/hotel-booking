"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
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
  const handleCheckboxChange = (option: string) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="rounded-[20px] mb-4 p-6 border border-color-2">
      <span className="flex justify-between items-center w-full text-left font-semibold text-[20px]">
        {title}
      </span>

      <div className="mt-4 space-y-6">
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
  );
};

export default function FewQuestions() {
  const router = useRouter();
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  useEffect(() => {
    const getPropertyDetail = async () => {
      try {
        const res = await getAPI(`${APIS.GET_MY_PROPERTIES}?propertyId=${id}`);
        const data = res?.data;
        if (!data) return;

        const preSelected: string[] = [];

        if (data.isSecurityCamera) preSelected.push("Security Camera");
        if (data.isWeapon) preSelected.push("Weapon");
        if (data.isDangerousAnimal) preSelected.push("Dangerous Animal");

        setSelectedOptions(preSelected);
      } catch (error) {
        console.error(error);
      }
    };
    getPropertyDetail();
  }, [id]);

  const handleNext = async () => {
    const propertyId =
      typeof window !== "undefined" ? localStorage.getItem("propertyId") : null;

    const payload = {
      propertyId: propertyId ? propertyId : id,
      isSecurityCamera: selectedOptions.includes("Security Camera"),
      isWeapon: selectedOptions.includes("Weapon"),
      isDangerousAnimal: selectedOptions.includes("Dangerous Animal"),
    };

    try {
      const res = await putAPI(APIS.UPDATE_PROPERTY, payload);

      // if (id) {
      //   router.back();
      // } else {
      router.push(`/become-a-host/review?id=${id}`);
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
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                Just few last question
              </h2>

              <div>
                <Accordion
                  title="Does your place have any of these?"
                  options={["Security Camera", "Weapon", "Dangerous Animal"]}
                  selected={selectedOptions}
                  setSelected={setSelectedOptions}
                />
              </div>
              <div>
                <div className="bg-[#E1E7EB] p-6 rounded-[12px] mt-5">
                  <h5 className="text-[20px] font-semibold">
                    Important things to know
                  </h5>
                  <p className="leading-6 mt-3">
                    Be sure to comply with your{" "}
                    <a className="underline font-semibold" href="javascript://">
                      local laws
                    </a>{" "}
                    and review Lebnon Rental’s{" "}
                    <a className="underline font-semibold" href="javascript://">
                      non-discrimination policy
                    </a>{" "}
                    and guest and host fees.{" "}
                    <strong className="font-medium">
                      {" "}
                      Update your cancellation policy after you publish.
                    </strong>
                  </p>
                </div>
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

          {/* Right Side Image */}
          <div className="w-[45%] hidden xl:flex">
            <Image
              src="/step-ten-img.png"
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
