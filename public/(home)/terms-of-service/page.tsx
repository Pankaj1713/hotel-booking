"use client";

import MainHeader from "@/components/HeaderComponent/MainHeader";
import React from "react";

const page = () => {
  return (
    <div className="custom_Container mt-24 w-full">
      <MainHeader title="Term of Service" />

      <h2 className="mt-4 text-secondary font-bold">BzyBe Terms of Service</h2>
      <h2 className=" text-secondary font-bold">June 20, 2025</h2>

      <div className="text-[#1D1E1C] space-y-6 mt-4 mb-12">
        <p>
          Welcome to BzyBe! These Terms of Service (“Terms”) govern your access
          to and use of the BzyBe platform (“BzyBe,” “we,” “our,” or “us”),
          including our website, mobile applications, and services
          (collectively, the “Platform”).
        </p>
        <p>
          By accessing or using BzyBe, you agree to be bound by these Terms. If
          you do not agree to these Terms, do not use the Platform.
        </p>

        <h2 className="text-lg font-semibold">1. Overview</h2>
        <p>
          BzyBe is a community-based platform that connects individuals and
          businesses with workers and service providers for casual, part-time,
          temporary, or odd jobs. BzyBe does not directly hire, employ, or
          manage users who provide services through the Platform.
        </p>

        <h2 className="text-lg font-semibold">2. Eligibility</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>You must be at least 18 years old to use BzyBe.</li>
          <li>You are legally capable of entering into binding contracts.</li>
          <li>All information you provide is accurate and up to date.</li>
          <li>You comply with all applicable laws in your jurisdiction.</li>
        </ul>

        <h2 className="text-lg font-semibold">3. User Accounts</h2>
        <p>
          To access most features, you must create an account. You are
          responsible for safeguarding your password and account credentials.
          You agree to notify BzyBe immediately of any unauthorized access or
          use.
        </p>

        <h2 className="text-lg font-semibold">4. Job and Service Listings</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>All listings must be truthful, lawful, and in good faith.</li>
          <li>
            You will not post jobs or services involving illegal activity,
            discrimination, exploitation, or harassment.
          </li>
          <li>
            BzyBe reserves the right to remove listings or suspend accounts for
            any reason, including suspected violations of these Terms.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">5. Payments</h2>
        <p>
          Currently, BzyBe facilitates direct arrangements between users. We are
          not a party to any payment transactions unless explicitly stated. You
          are responsible for setting, negotiating, and fulfilling your own
          payment agreements.
        </p>

        <h2 className="text-lg font-semibold">6. User Conduct</h2>
        <ul className="list-disc pl-5 space-y-1">
          <li>Violate any laws or third-party rights.</li>
          <li>Post false, misleading, or harmful content.</li>
          <li>Use the Platform for spam, fraud, or harassment.</li>
          <li>
            Interfere with the operation of the Platform or other users'
            enjoyment of it.
          </li>
        </ul>

        <h2 className="text-lg font-semibold">7. Disclaimers</h2>
        <p>
          BzyBe provides a platform for connecting users and makes no guarantees
          about the quality, safety, legality, or accuracy of job or service
          listings. We do not verify user identities or backgrounds.
        </p>
        <p>
          You use the Platform at your own risk. We disclaim all warranties,
          express or implied.
        </p>

        <h2 className="text-lg font-semibold">8. Limitation of Liability</h2>
        <p>
          To the maximum extent permitted by law, BzyBe shall not be liable for
          any indirect, incidental, consequential, or punitive damages,
          including lost profits, data, or goodwill arising from your use of the
          Platform.
        </p>

        <h2 className="text-lg font-semibold">9. Indemnity</h2>
        <p>
          You agree to defend, indemnify, and hold harmless BzyBe, its
          affiliates, officers, and employees from any claims, losses, or
          liabilities arising from your use of the Platform, your content, or
          your violation of these Terms.
        </p>

        <h2 className="text-lg font-semibold">10. Termination</h2>
        <p>
          We may suspend or terminate your account or access at any time for any
          reason, including violations of these Terms. You may delete your
          account at any time.
        </p>

        <h2 className="text-lg font-semibold">11. Governing Law</h2>
        <p>
          These Terms are governed by the laws of the State of California,
          without regard to its conflict of law provisions. Any disputes shall
          be resolved in the courts located in Los Angeles, CA.
        </p>

        <h2 className="text-lg font-semibold">12. Changes to These Terms</h2>
        <p>
          We may update these Terms from time to time. Continued use of the
          Platform after changes become effective constitutes your acceptance of
          the revised Terms.
        </p>

        <h2 className="text-lg font-semibold">13. Contact Us</h2>
        <p>
          If you have any questions, please contact us at:{" "}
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
