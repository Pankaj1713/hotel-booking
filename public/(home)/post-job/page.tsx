import React from "react";
import Head from "next/head";
import type { Metadata } from "next";

import PostJobForm from "@/components/post/PostJobForm";

export const metadata: Metadata = {
  title: "Post a Job | Hire Local on BzyBe",
  description:
    "Looking to hire? Post your job on BzyBe—get access to vetted local candidates across all categories. Easy to post, quick to connect.",
  openGraph: {
    title: "Post a Job | Hire Local on BzyBe",
    description:
      "Looking to hire? Post your job on BzyBe—get access to vetted local candidates across all categories. Easy to post, quick to connect.",
    url: "https://www.bzybe.com/post-job",
    type: "website",
    images: [
      {
        url: "https://www.bzybe.com/_next/static/media/BZYBE.fd707109.svg",
        width: 1200,
        height: 630,
        alt: "Post job",
      },
    ],
  },
};

const page = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: "", // will be filled dynamically if needed
    description: "",
    datePosted: "",
    employmentType: "",
    hiringOrganization: {
      "@type": "Organization",
      name: "BzyBe",
    },
    jobLocation: {
      "@type": "Place",
      address: "",
    },
  };
  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <PostJobForm />
    </>
  );
};

export default page;
