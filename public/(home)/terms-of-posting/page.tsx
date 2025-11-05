"use client";

import MainHeader from "@/components/HeaderComponent/MainHeader";
import React from "react";

const page = () => {
  return (
    <div className="custom_Container mt-24 w-full">
      <MainHeader title="Terms of Posting" />

      <h2 className="mt-4 text-secondary font-bold">Terms of Posting</h2>

      <div className="text-[#1D1E1C] space-y-6 mt-4 mb-12">
        <p>
          By checking this box and submitting a post on BzyBe, you agree to the
          following terms:
        </p>

        <h2 className="text-lg font-semibold">1. Accuracy of Information</h2>
        <p>
          You certify that all information in your post is truthful, accurate,
          and not misleading. You agree not to post duplicate, spam, or
          deceptive listings.
        </p>

        <h2 className="text-lg font-semibold">2. Compliance with Laws</h2>
        <p>
          You agree that your job or service post complies with all applicable
          local, state, and federal laws and regulations, including labor, wage,
          and safety standards.
        </p>

        <h2 className="text-lg font-semibold">3. No Discrimination</h2>
        <p>
          You may not post content that discriminates against individuals or
          groups based on race, gender, age, religion, disability, or any other
          protected class.
        </p>

        <h2 className="text-lg font-semibold">
          4. No Prohibited Services or Jobs
        </h2>
        <p>
          {" "}
          You agree not to post any jobs or services that promote illegal
          activity, adult services, weapons, or anything listed in BzyBe’s{" "}
          <strong>Prohibited Items & Services Policy.</strong>
        </p>

        <h2 className="text-lg font-semibold">5. Payment and Boost Features</h2>
        <p>
          You understand that optional features such as “Boost,” “Urgent,” or
          “Featured” may carry additional charges, and all payments are final
          and non-refundable unless otherwise stated.
        </p>

        <h2 className="text-lg font-semibold">6. Display of Address</h2>
        <p>
          {" "}
          If you choose to display an address, it will be publicly visible. If
          you choose to hide the address, only a general location will be shown
          on the map. BzyBe is not liable for any misuse of location data.
        </p>

        <h2 className="text-lg font-semibold">7. User Responsibility</h2>
        <p>
          You are solely responsible for interactions resulting from your post.
          BzyBe does not conduct background checks or guarantee the performance
          of any workers or service providers.
        </p>

        <h2 className="text-lg font-semibold">8. Right to Moderate</h2>
        <p>
          BzyBe reserves the right to edit, remove, or refuse any post that
          violates these terms or community standards, at its sole discretion.
        </p>

        <h2 className="text-lg font-semibold">9. Review and Rating System</h2>
        <p>
          You acknowledge that BzyBe allows users to leave reviews and ratings
          on completed jobs and services. You may not manipulate or falsify
          reviews.
        </p>

        <h2 className="text-lg font-semibold">10. Privacy and Communication</h2>
        <p>
          You consent to receive communications from BzyBe and users regarding
          your post. Your personal information will be handled in accordance
          with our Privacy Policy.
        </p>
      </div>
    </div>
  );
};

export default page;
