"use client";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";

const UploadedSuccess = () => {
  const router = useRouter();

  const handleNext = () => {
    router.push("/dashboard");
  };
  return (
    <div>
      <div className="container mx-auto my-30 text-center">
        <div>
          <div className="flex justify-center">
            <Image
              src="/circle-filled-blue-check-icon.svg"
              alt="Icon"
              width={120}
              height={120}
            />
          </div>

          <div className="mt-10">
            <h5 className="text-[24px] font-semibold mb-5">
              Listing sent to the Admin
            </h5>
            <p className="light-text-color max-w-[540px] mx-auto leading-6">
              The host has 24 hours to accept your request. You’ll pay now, but
              get a full refund if the booking isn’t confirmed.
            </p>
          </div>
          <div className="mt-7">
            {/* <a className="primary-btn min-w-[273px]" href="javascript://">
              Explore Lebnon Rental
            </a> */}
            <Button
              className="flex items-center gap-5"
              onClick={handleNext}
              variant="primary"
            >
              Explore Lebnon Rental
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
    </div>
  );
};

export default UploadedSuccess;
