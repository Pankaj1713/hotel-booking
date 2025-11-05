import ExploreServices from "@/components/home/ExploreServices";
import FaqAccordion from "@/components/home/FaqAccordion";
import Hero from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import JobCategories from "@/components/home/JobCategories";
import WhyBzyBe from "@/components/home/WhyBzyBe";

const Page = async () => {
  const resJob = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}user/job/category`,
    {
      cache: "no-store",
    }
  );
  const postsJob = await resJob.json();

  const resService = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}user/service/category`,
    {
      cache: "no-store",
    }
  );
  const postsService = await resService.json();

  return (
    <div>
      <Hero />
      <WhyBzyBe />
      <JobCategories data={postsJob} />
      <ExploreServices data={postsService} />
      <HowItWorks />
      <FaqAccordion allFaqs={true} />
    </div>
  );
};

export default Page;
