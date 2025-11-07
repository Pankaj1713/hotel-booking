"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

const HeroBanner = () => {
  const router = useRouter();

  const handleSearch = () => {
    router.push("/listing");
  };

  return (
    <section className="relative">
      <Image
        src="/hero-banner.png"
        alt="Hero Banner"
        width={1920}
        height={800}
        priority
        className="w-full h-[508px] object-cover rounded-bl-[30px] rounded-br-[30px]"
        sizes="100vw"
      />

      <div className="absolute left-0 right-0 top-60 z-10 px-8">
        <h2 className="font-bold text-white text-center text-[44px]">
          Stay the Way You Imagine
        </h2>
      </div>

      <div className="bg-white rounded-[16px] p-[20px] shadow-[0_12px_24px_0_rgba(0,0,0,0.12)] max-w-[1165px] mx-8 xl:mx-auto z-10 relative top-[-47px]">
        <div className="flex flex-col sm:flex-row gap-[10px]">
          <div className="relative w-full sm:w-[281px]">
            <input
              className="rounded-[9px] font-light border border-[#ccc] h-[60px] px-[16px] pe-12 text-[#353535] placeholder-[#606060] w-full"
              type="text"
              placeholder="Destination"
            />
            <i className="absolute top-5 right-5 z-10">
              <Image
                src="/location-icon.svg"
                alt="Icon"
                width={14}
                height={20}
              />
            </i>
          </div>

          <div className="relative w-full sm:w-[181px]">
            <input
              className="rounded-[9px] font-light border border-[#ccc] h-[60px] px-[16px] pe-12 text-[#353535] placeholder-[#606060] w-full"
              type="text"
              placeholder="Check-in"
            />
            <i className="absolute top-5 right-[14px] z-10">
              <Image
                src="/calender-icon.svg"
                alt="Icon"
                width={21}
                height={21}
              />
            </i>
          </div>

          <div className="relative w-full sm:w-[181px]">
            <input
              className="rounded-[9px] font-light border border-[#ccc] h-[60px] px-[16px] pe-12 text-[#353535] placeholder-[#606060] w-full"
              type="text"
              placeholder="Check-out"
            />
            <i className="absolute top-5 right-[14px] z-10">
              <Image
                src="/calender-icon.svg"
                alt="Icon"
                width={21}
                height={21}
              />
            </i>
          </div>

          <div className="relative w-full sm:w-[241px]">
            <input
              className="rounded-[9px] font-light border border-[#ccc] h-[60px] px-[16px] pe-12 text-[#353535] placeholder-[#606060] w-full"
              type="text"
              placeholder="Person"
            />
            <i className="absolute top-5 right-5 z-10">
              <Image src="/user-icon.svg" alt="Icon" width={14} height={20} />
            </i>
          </div>

          <div className="relative w-full sm:w-[192px]">
            <button
              onClick={handleSearch}
              className="primary-btn justify-center items-center gap-2 h-[60px] w-full flex"
            >
              <i>
                <Image
                  src="/search-icon.svg"
                  alt="Icon"
                  width={16}
                  height={16}
                />
              </i>
              <span>Search</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
