import HeroHostSection from "@/components/home-host/HeroBannerHost"
import MatrixSection from "@/components/home-host/Matrix"
import RentalSection from "@/components/home-host/Rental"
import HostingStepsSection from "@/components/home-host/HostingSteps"
import FaqHostSection from "@/components/home-host/FaqHost"
export default function Home() {
  return (
    <div>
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
