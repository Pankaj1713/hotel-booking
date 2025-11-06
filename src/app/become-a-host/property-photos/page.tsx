"use client";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function PropertyPhotos() {
  const router = useRouter();

  const handleNext = () => {
    router.push("/become-a-host/create-title");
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
                Add photos to your listing{" "}
                <span className="text-[24px] font-medium">
                  (Choose at least 5 photos)
                </span>{" "}
              </h2>
              <p className="mb-8 leading-5 light-text-color">
                Upload at least one photo to publish your listing. We strongly
                suggest adding multiple photos to attract attention to your
                listing. Do not include images of your stay name or contact
                information.
              </p>

              <div className="w-full h-[196px] border border-dashed border-color-2 rounded-[12px] relative">
                <div className="absolute w-full h-full flex justify-center items-center">
                  <div>
                    <i className="flex justify-center mb-5">
                      <Image
                        src="/upload-gray-icon.svg"
                        alt="Icon"
                        width={28}
                        height={34}
                      />
                    </i>
                    <span className="primary-btn">Upload Photos</span>
                  </div>
                </div>
                <input
                  className="absolute w-full h-full cursor-pointer opacity-0"
                  type="file"
                />
              </div>

              <div className="grid grid-cols-2 gap-1 mt-7">
                <div className="relative">
                  <div className="flex flex-col sm:flex-row justify-between absolute top-3 left-3 right-3 bottom-3">
                    <div>
                      <span className="text-[12px] text-white bg-[rgba(18,18,18,0.48)] px-2 py-1 rounded-[4px]">
                        Cover Photo
                      </span>
                    </div>
                    <div className="flex gap-1">
                      <a
                        className="w-[32px] h-[32px] bg-white rounded-full flex justify-center items-center  transition-colors duration-300 ease-in-out hover:bg-gray-200"
                        href="javascript://"
                      >
                        <Image
                          src="/pencil-black-icon.svg"
                          alt="Icon"
                          width={14}
                          height={14}
                        />
                      </a>

                      <a
                        className="w-[32px] h-[32px] bg-white rounded-full flex justify-center items-center  transition-colors duration-300 ease-in-out hover:bg-red-200"
                        href="javascript://"
                      >
                        <Image
                          src="/delete-black-icon.svg"
                          alt="Icon"
                          width={11}
                          height={14}
                        />
                      </a>
                    </div>
                  </div>
                  <Image
                    src="/product.png"
                    alt="Icon"
                    width={340}
                    height={176}
                    className="w-full h-[176px] rounded-[12px] object-cover"
                  />
                </div>
                <div className="relative">
                  <div className="flex flex-col sm:flex-row justify-between absolute top-3 left-3 right-3 bottom-3">
                    <div>
                      <span className="text-[12px] text-white bg-[rgba(18,18,18,0.48)] px-2 py-1 rounded-[4px]">
                        Cover Photo
                      </span>
                    </div>
                    <div className="flex gap-1">
                      <a
                        className="w-[32px] h-[32px] bg-white rounded-full flex justify-center items-center  transition-colors duration-300 ease-in-out hover:bg-gray-200"
                        href="javascript://"
                      >
                        <Image
                          src="/pencil-black-icon.svg"
                          alt="Icon"
                          width={14}
                          height={14}
                        />
                      </a>

                      <a
                        className="w-[32px] h-[32px] bg-white rounded-full flex justify-center items-center  transition-colors duration-300 ease-in-out hover:bg-red-200"
                        href="javascript://"
                      >
                        <Image
                          src="/delete-black-icon.svg"
                          alt="Icon"
                          width={11}
                          height={14}
                        />
                      </a>
                    </div>
                  </div>
                  <Image
                    src="/product.png"
                    alt="Icon"
                    width={340}
                    height={176}
                    className="w-full h-[176px] rounded-[12px] object-cover"
                  />
                </div>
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
              src="/step-seven-img.png"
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
