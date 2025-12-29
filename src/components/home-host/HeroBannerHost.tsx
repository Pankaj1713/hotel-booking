"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

const HeroBanner = () => {
  const router = useRouter();

  return (
    <section className="relative">
      <Image
        src="/hero-banner-host.png"
        alt="Hero Banner"
        width={1920}
        height={700}
        priority
        className="w-full h-[500px] md:h-[700px] object-cover"
        sizes="100vw"
      />

      <div className="absolute left-0 right-0 top-10 md:top-60 z-10 px-8">
        <h4 className="text-center text-white text-[44px] font-medium">
          Learn more about hosting with
        </h4>
        <h2 className="font-bold text-white text-center text-[44px]">
          Lebanon Rental
        </h2>

        <div className="text-center mt-5">
          <button
            onClick={() => router.push("/become-a-host/get-started")}
            className="primary-btn"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
