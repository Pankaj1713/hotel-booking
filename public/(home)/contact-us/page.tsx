"use client";

import React from "react";
import "react-phone-input-2/lib/style.css";

import MainHeader from "@/components/HeaderComponent/MainHeader";
import ContactUs from "@/components/auth/ContactUs";

const page = () => {
  return (
    <div className="custom_Container mt-24 w-full">
      <MainHeader title="Contact Us" />
      <ContactUs />
    </div>
  );
};

export default page;
