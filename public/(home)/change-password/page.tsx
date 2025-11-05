"use client";

import React from "react";
import "react-phone-input-2/lib/style.css";

import MainHeader from "@/components/HeaderComponent/MainHeader";
import ChangePassword from "@/components/auth/ChangePassword";

const page = () => {
  return (
    <div className="custom_Container mt-24 w-full">
      <MainHeader title="Change Password" />
      <ChangePassword />
    </div>
  );
};

export default page;
