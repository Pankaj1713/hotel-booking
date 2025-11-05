"use client";

import MainHeader from "@/components/HeaderComponent/MainHeader";
import React from "react";

const page = () => {
  return (
    <div className="custom_Container mt-24 w-full">
      <MainHeader title="Privacy Policy" />
      <h2 className="mt-4 text-secondary font-bold">BzyBe Privacy Policy</h2>
      <h2 className=" text-secondary font-bold">June 25, 2025</h2>

      <div className="text-[#1D1E1C] space-y-6 mt-4 mb-12">
        <p className="text-xl font-semibold">Privacy Policy</p>
        <p>
          At BzyBe (“we,” “our,” or “us”), your privacy is important to us. This
          Privacy Policy explains how we collect, use, disclose, and protect
          your personal information when you use our website, mobile
          application, and related services (the “Platform”).
        </p>

        <h2 className="text-lg font-semibold">1. Information We Collect</h2>

        <p className="font-semibold">a. Information You Provide Directly</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Name, email address, phone number, and location</li>
          <li>Profile details, job listings, and service offerings</li>
          <li>Payment or billing information (if applicable)</li>
          <li>Messages, reviews, and feedback shared on the platform</li>
        </ul>

        <p className="font-semibold">b. Information Collected Automatically</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>IP address, browser type, and device data</li>
          <li>Usage details (e.g., pages visited, time on site)</li>
          <li>Cookies and similar tracking technologies (see section 6)</li>
        </ul>

        <h2 className="text-lg font-semibold">
          2. How We Use Your Information
        </h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Operate and maintain the BzyBe platform</li>
          <li>Connect job posters and service providers</li>
          <li>Improve and personalize user experience</li>
          <li>
            Communicate with you about updates, offers, and service issues
          </li>
          <li>Ensure compliance with our Terms of Service</li>
          <li>Prevent fraud and enhance platform security</li>
        </ul>

        <h2 className="text-lg font-semibold">
          3. How We Share Your Information
        </h2>
        <p>
          We do not sell your personal information. However, we may share it
          with:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>Other users (as needed to fulfill a job/service request)</li>
          <li>Payment processors (if applicable)</li>
          <li>Service providers who help us operate our platform</li>
          <li>
            Legal authorities, if required by law or to protect our rights
          </li>
        </ul>

        <h2 className="text-lg font-semibold">4. Your Choices</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Update or delete your account information at any time</li>
          <li>Opt out of marketing emails by clicking “unsubscribe”</li>
          <li>Request access to, correction of, or deletion of your data</li>
        </ul>

        <h2 className="text-lg font-semibold">5. Data Retention</h2>
        <p>
          We retain your information as long as necessary to provide services
          and comply with legal obligations. You may request deletion of your
          data at any time by contacting{" "}
          <a
            href="mailto:support@bzybe.com"
            className="text-blue-600 underline"
          >
            support@bzybe.com
          </a>
          .
        </p>

        <h2 className="text-lg font-semibold">
          6. Cookies and Tracking Technologies
        </h2>
        <p>
          We use cookies and similar tools to improve functionality and
          understand user behavior. You can modify your browser settings to
          block cookies, though some features may not work as intended.
        </p>

        <h2 className="text-lg font-semibold">7. Data Security</h2>
        <p>
          We take reasonable measures to protect your information, but no method
          of transmission over the internet is 100% secure. Use the platform at
          your own risk.
        </p>

        <h2 className="text-lg font-semibold">8. Children’s Privacy</h2>
        <p>
          BzyBe is not intended for children under 18. We do not knowingly
          collect information from individuals under 18 years of age.
        </p>

        <h2 className="text-lg font-semibold">9. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. If changes are
          made, we will post the updated version and revise the "Effective Date"
          above.
        </p>

        <h2 className="text-lg font-semibold">10. Contact Us</h2>
        <p>
          For questions or concerns about this Privacy Policy, please contact us
          at:{" "}
          <a
            href="mailto:support@bzybe.com"
            className="text-blue-600 underline"
          >
            support@bzybe.com
          </a>
        </p>
      </div>
    </div>
  );
};

export default page;
