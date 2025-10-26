"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

interface AccordionProps {
  title: string;
  options: string[];
}

const Accordion = ({ title, options }: AccordionProps) => {
  const [isOpen, setIsOpen] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);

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
      <span className="flex justify-between items-center w-full text-left font-semibold text-[20px]">
        {title}
      </span>

      {/* Expandable Section */}
      <div
        className={`grid transition-all duration-500 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-6">
            {options.map((option) => (
              <label
                key={option}
                className="flex items-center gap-3  cursor-pointer"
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

export default function Home() {
  return (
    <div>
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
                  options={[
                    "Security Camera",
                    "Weapon",
                    "Dangerous Animal",
                  ]}
                /> 
              </div>
              <div>
                 <div className="bg-[#E1E7EB] p-6 rounded-[12px] mt-5">
                  <h5 className="text-[20px] font-semibold">Important things to know</h5>
                  <p className="leading-6 mt-3">Be sure to comply with your <a className="underline font-semibold" href="javascript://">local laws</a> and review Lebnon Rental’s <a className="underline font-semibold" href="javascript://">non-discrimination policy</a> and guest and host fees. <strong className="font-medium"> Update your cancellation 
                    policy after you publish.</strong></p>
                 </div>
              </div>
            </div>

            {/* Bottom Sticky Button */}
             <div className="sticky xl:absolute bottom-0 left-0 right-0 pb-8 bg-white pr-0 xl:pr-16">
                          <div className="border-t-1 border-color-2 pt-4 flex justify-between items-center">
                            <div>
                              <button className="h-[56px] text-base px-6 rounded-[9px] bg-transparent flex items-center gap-5 transition-colors duration-300 ease-in-out hover:bg-gray-100"> <i><Image
                                src="/chevron-arrow-black-left.svg"
                                alt="Icon"
                                width={7}
                                height={11}
                              /></i> Back</button>
                            </div>
            
                            <div>
                              <button className="primary-btn min-w-[179px] flex items-center gap-5">Next <i><Image
                                src="/chevron-arrow-white-right.svg"
                                alt="Icon"
                                width={7}
                                height={11}
                              /></i> </button>
                            </div>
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
