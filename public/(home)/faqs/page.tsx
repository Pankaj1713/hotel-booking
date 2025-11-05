"use client";

import MainHeader from "@/components/HeaderComponent/MainHeader";
import FaqAccordion from "@/components/home/FaqAccordion";
import React from "react";

const page = () => {
  return (
    <div className="custom_Container mt-24 w-full">
      <MainHeader title="FAQs" />
      <FaqAccordion allFaqs={false} />
    </div>
  );
};

export default page;
