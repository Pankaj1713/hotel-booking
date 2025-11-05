import React from "react";
import type { Metadata } from "next";
import Head from "next/head";

import PostServiceForm from "@/components/post/PostServiceForm";

export const metadata: Metadata = {
  title: "Post a Service | Become a BzyBe Provider",
  description:
    "Have a service to offer? Post it on BzyBe and reach local customers—tutoring, beauty, wellness, pet care, home help, and more.",
  openGraph: {
    title: "Post a Service | Become a BzyBe Provider",
    description:
      "Have a service to offer? Post it on BzyBe and reach local customers—tutoring, beauty, wellness, pet care, home help, and more.",
    url: "https://www.bzybe.com/post-service",
    type: "website",
    images: [
      {
        url: "https://www.bzybe.com/_next/static/media/BZYBE.fd707109.svg",
        width: 1200,
        height: 630,
        alt: "Post service",
      },
    ],
  },
};

const page = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "",
    provider: {
      "@type": "Person",
      name: "",
    },
    areaServed: "",
    description: "",
  };

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <PostServiceForm />
    </>
  );
};

export default page;
