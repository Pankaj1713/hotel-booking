"use client";

import MainHeader from "@/components/HeaderComponent/MainHeader";
import React from "react";

const page = () => {
  return (
    <div className="custom_Container mt-24 w-full">
      <MainHeader title="About Us" />
      <h2 className="mt-4 text-secondary font-bold">BzyBe About Us</h2>
      <div className="text-[#1D1E1C] space-y-6 mt-4 mb-12">
        <p>
          BzyBe is a modern gig platform designed to simplify how people find
          local help, flexible work, and trusted service providers—while
          powering a circular economy rooted in trust, community, and
          opportunity.
        </p>

        <p>
          Whether you need a last-minute dog walker, help with yardwork, or a
          professional massage therapist, BzyBe connects you with reliable
          individuals and service providers in your area—fast.
        </p>

        <p>
          We built BzyBe to cut through the noise of outdated job boards and
          sketchy listings. Every post is straightforward, map-based, and built
          for real-world results. After each job or service, both parties can
          leave ratings and reviews to build a trusted network you can count on.
        </p>

        <div className="space-y-3">
          <h2 className="text-lg font-semibold">
            For Workers & Service Providers:
          </h2>
          <p>
            Promote your skills, build your reputation, and pick up gigs that
            fit your schedule—with no middlemen or red tape.
          </p>

          <h2 className="text-lg font-semibold">For Hirers:</h2>
          <p>
            Post jobs or service needs in minutes, compare providers, and choose
            from local talent with transparent feedback and profiles.
          </p>
        </div>

        <p>
          At its core, BzyBe fuels a circular service economy, where neighbors
          hire neighbors, local businesses grow through community demand, and
          everyone benefits.
        </p>

        <p className="font-semibold text-lg">
          No clutter. No confusion. Just real people, real work, and real
          results.
        </p>
      </div>
    </div>
  );
};

export default page;
