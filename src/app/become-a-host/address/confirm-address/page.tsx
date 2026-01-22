"use client";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function ConfirmAddress() {
  const router = useRouter();

  const handleNext = () => {
    router.push("/become-a-host/amenities");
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
                Confirm your address
              </h2>
              <div className="space-y-1">
                <div>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Street"
                  />
                </div>
                <div>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Flat, suite etc. (optional)"
                  />
                </div>
                <div>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="City"
                  />
                </div>
                <div>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="State"
                  />
                </div>
                <div>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Post code"
                  />
                </div>
                <div>
                  <input
                    className="form-control"
                    type="text"
                    placeholder="Country/region"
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
            <iframe
              className="w-full h-[calc(100vh-90px)] object-cover object-center"
              src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d2965.0824050173574!2d-93.63905729999999!3d41.998507000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sWebFilings%2C+University+Boulevard%2C+Ames%2C+IA!5e0!3m2!1sen!2sus!4v1390839289319"
              width="100%"
              height="100%"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
