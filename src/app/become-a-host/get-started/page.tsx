"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
export default function HostStep1() {
  const router = useRouter();
  const handleNext = () => {
    router.push("/become-a-host/property-type");
  };
  return (
    <div>
      <div className="container mx-auto">
        <div className="flex">
          <div className="w-full xl:w-[55%] relative ">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                It’s easy to get started on Lebanon Rental
              </h2>
              <div className="space-y-2">
                <div className="border border-color-2 p-[20px] rounded-[12px]">
                  <div className="mb-3">
                    <Image
                      src="/abt-ur-place.svg"
                      alt="Icon"
                      width={32}
                      height={32}
                    />
                  </div>
                  <h6 className="text-[16px] font-semibold">
                    Tell us about your place
                  </h6>
                  <p className="light-text-color mt-3">
                    Share some basic info, like where it is and how many guests
                    can stay.
                  </p>
                </div>
                <div className="border border-color-2 p-[20px] rounded-[12px]">
                  <div className="mb-3">
                    <Image
                      src="/stand-out.svg"
                      alt="Icon"
                      width={29}
                      height={32}
                    />
                  </div>
                  <h6 className="text-[16px] font-semibold">
                    Make it stand out
                  </h6>
                  <p className="light-text-color mt-3">
                    Add 5 or more photos plus a title and description - we’ll
                    help you out.
                  </p>
                </div>
                <div className="border border-color-2 p-[20px] rounded-[12px]">
                  <div className="mb-3">
                    <Image
                      src="/circle-filled-black-check-icon.svg"
                      alt="Icon"
                      width={24}
                      height={24}
                    />
                  </div>
                  <h6 className="text-[16px] font-semibold">
                    Finish up and publish
                  </h6>
                  <p className="light-text-color mt-3">
                    Choose a starting price, verify few details, then publish
                    your listing
                  </p>
                </div>
              </div>
            </div>
            <div className="sticky xl:absolute bottom-0 left-0 right-0 pb-8 bg-white pr-0 xl:pr-16">
              <div className="border-t-1 border-color-2 pt-4 text-end">
                <button
                  className="primary-btn min-w-[179px] flex items-center gap-5"
                  onClick={handleNext}
                >
                  Next{" "}
                  <i>
                    <Image
                      src="/chevron-arrow-white-right.svg"
                      alt="Icon"
                      width={7}
                      height={11}
                    />
                  </i>{" "}
                </button>
              </div>
            </div>
          </div>
          <div className="w-[45%] hidden xl:flex ">
            <Image
              src="/first-step-img.png"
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
