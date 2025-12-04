"use client";
import HostHeader from "@/components/common/Header-host";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function CreateTitle() {
  const router = useRouter();

  const handleNext = () => {
    router.push("/become-a-host/pricing");
  };

  const handleBack = () => {
    router.back();
  };

  return (
    <div>
      <HostHeader />
      <div className="container mx-auto">
        <div className="flex">
          <div className="w-full xl:w-[55%] relative ">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                Create a title for your listing?
              </h2>
              <p className="mb-8 light-text-color leading-6">
                {` Catch guest's attention with a listing title that highlights
                what makes your place special. This can not be your business
                name.`}
              </p>

              <div>
                <input
                  className="form-control"
                  placeholder="Enter title"
                  type="text"
                />
                <p className="font-medium text-end mt-2">0/50</p>
              </div>

              <div className="mt-10">
                <h5 className="text-[20px] font-bold">
                  Describe your place to guests
                </h5>
                <p className="mt-5 light-text-color leading-6">
                  Write a quick summary of your place. You can highlight what is
                  special about your space, your business and how you will
                  interact with guests. Do not include business name or contact
                  information.
                </p>
              </div>

              <div className="mt-6">
                <textarea
                  className="form-control textarea"
                  placeholder="Type here..."
                ></textarea>
                <p className="font-medium text-end mt-2">0/200</p>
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
              src="/step-eight-img.png"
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
