"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Link from "next/link";
import HostHeader from "@/components/common/Header-host";
export default function Home() {
  const router = useRouter();

  const handleNext = () => {
    router.push("/upload-success");
  };

  const handleBack = () => {
    router.back();
  };
  return (
    <div>
      <HostHeader />
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row">
          <div className="w-full xl:w-[55%] relative ">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold mt-8 mb-6">What’s next?</h2>
              <p className="light-text-color mb-6">
                Before publishing your listing make sure everything looks good.{" "}
              </p>

              <div className="space-y-4">
                <div className="border border-color-2 p-[32px] rounded-[20px]">
                  <h5 className="text-lg font-bold flex items-center gap-3.5">
                    <i>
                      <Image
                        src="/star-green-tick.svg"
                        alt="Icon"
                        width={32}
                        height={32}
                      />
                    </i>{" "}
                    Verify a few details and publish
                  </h5>
                  <p className="light-text-color text-sm mt-0.5 pl-[45px]">
                    We’ll let you know if you need to confirm your identity or
                    register with the local government.
                  </p>
                  <p className="text-[#038136] font-medium flex items-center gap-2 mt-3 pl-[45px]">
                    <i>
                      <Image
                        src="/circle-filled-green-check-icon.svg"
                        alt="Icon"
                        width={20}
                        height={20}
                      />
                    </i>{" "}
                    Complete
                  </p>
                </div>
                <div className="border border-color-2 p-[32px] rounded-[20px]">
                  <h5 className="text-lg font-bold flex items-center gap-3.5">
                    <i>
                      <Image
                        src="/calender-green-icon.svg"
                        alt="Icon"
                        width={32}
                        height={32}
                      />
                    </i>{" "}
                    Setup your Availability
                  </h5>
                  <p className="light-text-color text-sm mt-0.5 pl-[45px]">
                    Choose which dates your listing is available. It will be
                    visible 24 hours after you publish.
                  </p>
                  <a
                    className="text-[#073A56] mt-4 font-medium ml-[45px] underline inline-flex gap-2 items-center hover:no-underline"
                    href="javascript://"
                  >
                    Setup Availability{" "}
                    <i className="pt-1">
                      <Image
                        src="/chevron-arrow-blue-right.svg"
                        alt="Icon"
                        width={7}
                        height={11}
                      />
                    </i>
                  </a>
                </div>
                <div className="border border-color-2 p-[32px] rounded-[20px]">
                  <h5 className="text-lg font-bold flex items-center gap-3.5">
                    <i>
                      <Image
                        src="/pencil-green-icon.svg"
                        alt="Icon"
                        width={32}
                        height={32}
                      />
                    </i>{" "}
                    Adjust your Setting
                  </h5>
                  <p className="light-text-color text-sm mt-0.5 pl-[45px]">
                    Set house rules, select a cancellation policy, choose how
                    guests book and more.
                  </p>
                  <a
                    className="text-[#073A56] mt-4 font-medium ml-[45px] underline inline-flex gap-2 items-center hover:no-underline"
                    href="javascript://"
                  >
                    Cancellation Policy{" "}
                    <i className="pt-1">
                      <Image
                        src="/chevron-arrow-blue-right.svg"
                        alt="Icon"
                        width={7}
                        height={11}
                      />
                    </i>
                  </a>
                </div>
                <div className="border border-color-2 p-[32px] rounded-[20px]">
                  <h5 className="text-lg font-bold flex items-center gap-3.5">
                    <i>
                      <Image
                        src="/doller-green-icon.svg"
                        alt="Icon"
                        width={32}
                        height={38}
                      />
                    </i>{" "}
                    Add a Payout Method
                  </h5>
                  <p className="light-text-color text-sm mt-0.5 pl-[45px]">
                    {` You'll need to set up your payouts in order to get paid.`}
                  </p>
                  <a
                    className="text-[#073A56] mt-4 font-medium ml-[45px] underline inline-flex gap-2 items-center hover:no-underline"
                    href="javascript://"
                  >
                    Add Payout{" "}
                    <i className="pt-1">
                      <Image
                        src="/chevron-arrow-blue-right.svg"
                        alt="Icon"
                        width={7}
                        height={11}
                      />
                    </i>
                  </a>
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
                  Save Lisiting
                </Button>
              </div>
            </div>
          </div>
          <div className="w-full xl:w-[45%] h-auto xl:h-[calc(100vh-90px)] xl:flex bg-[#EAEAEA] justify-center items-center p-5">
            <div className="card max-w-[350px] mx-auto h-[374px] bg-white rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
              <div className="relative">
                <a
                  className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
                  href="javascript://"
                ></a>
                <Image
                  src="/product.png"
                  alt="Icon"
                  width={305}
                  height={220}
                  className="w-full h-[220px]"
                />
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  <h4 className="text-base font-semibold cursor-pointer hover:underline">
                    Seaside Serenity Villa
                  </h4>
                  <p className="flex items-center gap-1.5">
                    <i>
                      <Image
                        src="/star-icon.svg"
                        alt="Icon"
                        width={16}
                        height={16}
                      />
                    </i>
                    <span className="text-sm">4.5 (150)</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <i>
                      <Image
                        src="/location2-icon.svg"
                        alt="Icon"
                        width={12}
                        height={15}
                      />
                    </i>{" "}
                    <span>Beirut, Lebanon, Middle East</span>{" "}
                  </p>
                </div>
                <div className="flex justify-between mt-6">
                  <p className="primary-text-color">
                    <strong>$100</strong>/night
                  </p>
                  <Link
                    className="flex gap-1.5 items-center"
                    href="/dashboard/host-details"
                  >
                    <span className="underline hover:no-underline">
                      View Details
                    </span>{" "}
                    <i>
                      <Image
                        src="/arrow-right-icon.svg"
                        alt="Icon"
                        width={16}
                        height={13}
                      />
                    </i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
