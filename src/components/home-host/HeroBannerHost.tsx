"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const HeroBannerHost = () => {
  const router = useRouter();

  return (
    <section className="relative">
      <Image
        src="/hero-banner-host.png"
        alt="Hero Banner"
        width={1920}
        height={700}
        priority
        sizes="100vw"
        className="w-full h-[420px] sm:h-[500px] md:h-[700px] object-cover"
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
        <h4 className="text-white font-medium text-[22px] sm:text-[28px] md:text-[44px] leading-tight">
          Learn more about hosting with
        </h4>

        <h2 className="mt-1 text-white font-bold text-[28px] sm:text-[36px] md:text-[44px]">
          Lebanon Rental
        </h2>

        <button
          onClick={() => router.push("/become-a-host/get-started")}
          className="primary-btn mt-6 px-6 py-3 text-sm sm:text-base"
        >
          Get Started
        </button>
      </div>
    </section>
  );
};

export default HeroBannerHost;
