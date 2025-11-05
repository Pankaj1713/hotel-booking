"use client";

import MainHeader from "@/components/HeaderComponent/MainHeader";
import React from "react";

const page = () => {
  return (
    <div className="custom_Container mt-24 w-full">
      <MainHeader title="Cookie Policy" />
      <h2 className="mt-4 text-secondary font-bold">BzyBe Cookie Policy</h2>
      <h2 className=" text-secondary font-bold">June 25, 2025</h2>

      <div className="text-[#1D1E1C] space-y-6 mt-4 mb-12">
        <h1 className="text-xl font-semibold">Cookie Policy</h1>
        <p>
          This Cookie Policy explains how BzyBe (“we,” “our,” or “us”) uses
          cookies and similar technologies to recognize you when you visit our
          website at{" "}
          <a href="https://bzybe.com" className="text-blue-600 underline">
            bzybe.com
          </a>{" "}
          (“Website”) and how you can manage your preferences.
        </p>
        <p>
          By using our Website, you agree to the use of cookies as outlined
          below.
        </p>

        <h2 className="text-lg font-semibold">1. What Are Cookies?</h2>
        <p>
          Cookies are small text files stored on your browser or device when you
          visit a website. They help us improve your experience by remembering
          your preferences, analyzing site traffic, and showing relevant
          content.
        </p>
        <p>Cookies can be:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>First-party cookies (set by BzyBe)</li>
          <li>
            Third-party cookies (set by external services we use, like analytics
            or social media tools)
          </li>
        </ul>

        <h2 className="text-lg font-semibold">2. Types of Cookies We Use</h2>

        <p className="font-semibold">a. Essential Cookies</p>
        <p>
          These are required for core functionality, like account login,
          security, and navigation. Disabling these may impact how the site
          works.
        </p>

        <p className="font-semibold">b. Performance & Analytics Cookies</p>
        <p>
          These help us understand how users interact with the site (e.g., pages
          viewed, time spent) so we can improve performance. We may use tools
          like Google Analytics.
        </p>

        <p className="font-semibold">c. Functional Cookies</p>
        <p>
          These remember choices you make, like your language, location, or
          previous job searches, to personalize your experience.
        </p>

        <p className="font-semibold">d. Advertising & Social Media Cookies</p>
        <p>
          These are set by third parties to deliver ads that may be relevant to
          you or to enable sharing on social networks.
        </p>

        <h2 className="text-lg font-semibold">3. How You Can Manage Cookies</h2>
        <p>Most browsers allow you to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>View and delete cookies</li>
          <li>Block all cookies or specific types</li>
          <li>Receive alerts before cookies are stored</li>
        </ul>
        <p>
          To manage cookies, check your browser’s settings or visit:{" "}
          <a
            href="https://www.allaboutcookies.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            https://www.allaboutcookies.org
          </a>
        </p>
        <p>
          If you disable cookies, some features of the site may not function
          properly.
        </p>

        <h2 className="text-lg font-semibold">4. Third-Party Cookies</h2>
        <p>
          We may use third-party services like Google, Meta (Facebook), or other
          advertising and analytics providers. These third parties may set their
          own cookies on your device. We do not control their tracking
          technologies and suggest reviewing their privacy policies directly.
        </p>

        <h2 className="text-lg font-semibold">5. Updates to This Policy</h2>
        <p>
          We may update this Cookie Policy to reflect changes in technology,
          law, or our business operations. When we do, we’ll revise the
          “Effective Date” at the top of this page.
        </p>

        <h2 className="text-lg font-semibold">6. Contact Us</h2>
        <p>
          If you have questions about our use of cookies or this policy, contact
          us at:{" "}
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
