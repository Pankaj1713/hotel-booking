"use client";
import HeroHostSection from "@/components/home-host/HeroBannerHost";
import MatrixSection from "@/components/home-host/Matrix";
import RentalSection from "@/components/home-host/Rental";
import HostingStepsSection from "@/components/home-host/HostingSteps";
import FaqHostSection from "@/components/home-host/FaqHost";
import HostHeader from "@/components/common/Header-host";
import { useRouter } from "next/navigation";
export default function HomeHost() {
  const router = useRouter();
  const handleNext = () => {
    router.push("/become-a-host/get-started");
  };
  return (
    <div>
      <HostHeader type="landing-page" onSaveExit={handleNext} />
      <HeroHostSection />
      <section className="py-20">
        <div className="container mx-auto">
          <MatrixSection />
        </div>
      </section>
      <section className="py-20 gray-bg-color-1">
        <div className="container mx-auto">
          <RentalSection />
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto">
          <HostingStepsSection />
        </div>
      </section>
      <section className="py-20 gray-bg-color-1">
        <div className="container mx-auto">
          <FaqHostSection />
        </div>
      </section>
    </div>
  );
}
