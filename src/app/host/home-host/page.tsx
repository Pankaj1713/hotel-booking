import Image from "next/image";
import HeroHostSection from "@/components/home-host/HeroBannerHost"
import MatrixSection from "@/components/home-host/Matrix"
export default function Home() {
  return (
    <div>
      <HeroHostSection />
      <section className="py-20">
        <div className="container mx-auto">
          <MatrixSection />
        </div>
      </section>


    </div>


  );
}
