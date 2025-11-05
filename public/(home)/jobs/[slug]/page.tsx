import React from "react";
import type { Metadata } from "next";
import Head from "next/head";
import { cookies } from "next/headers";

import JobListingPage from "@/components/lisiting/Job";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = decodeURIComponent(slug);
  const formattedCategory =
    category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

  return {
    title: `Category Jobs Near You | BzyBe`,
    description: `Browse Category job openings in your area. Find flexible, part-time, and temp roles today.`,
    openGraph: {
      title: `Category Jobs Near You | BzyBe`,
      description: `Browse Category job openings in your area. Find flexible, part-time, and temp roles today.`,
      url: `https://www.bzybe.com/jobs/${category}`,
      type: "website",
      images: [
        {
          url: "https://www.bzybe.com/_next/static/media/BZYBE.fd707109.svg",
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}

const Page = async ({ params, searchParams }: any) => {
  const category = decodeURIComponent(params.category);
  const formattedCategory =
    category.charAt(0).toUpperCase() + category.slice(1).toLowerCase();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Category Job Listings`,
    url: `https://www.bzybe.com/jobs/${category}`,
    itemListElement: [],
  };

  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;

  const locationRes = cookieStore.get("address")?.value;
  const locationFromCookie = locationRes ? JSON.parse(locationRes) : null;

  const {
    radius = "100",
    minCompensation = "0",
    maxCompensation = "0",
    compensationTime = "",
    zip = "",
    latitude,
    longitude,
    city,
    search = "",
    page = "1",
  } = searchParams;

  const slug = params?.slug;
  const pageNumber = typeof page === "string" ? parseInt(page) : 1;

  const lat = latitude || locationFromCookie?.lat;
  const lng = longitude || locationFromCookie?.lng;
  const cityValue = city || locationFromCookie?.city;

  const employmentTypeRaw = searchParams?.employmentType;

  const employmentType = Array.isArray(employmentTypeRaw)
    ? employmentTypeRaw
    : employmentTypeRaw
    ? [employmentTypeRaw]
    : [];

  const queryString = employmentType
    .map((value, index) => `employmentType[${index}]=${value}`)
    .join("&");

  function buildFilterQuery(params: Record<string, any>) {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
      if (
        value !== undefined &&
        value !== null &&
        !(typeof value === "string" && value.trim() === "")
      ) {
        if (Array.isArray(value)) {
          value.forEach((v) => {
            if (v !== "") query.append(key, v);
          });
        } else {
          query.append(key, value.toString());
        }
      }
    });

    return query.toString();
  }

  const filterParams = {
    radius,
    minCompensation,
    maxCompensation,
    compensationTime,
    search,
    latitude: lat,
    longitude: lng,
    zip,
    page: pageNumber - 1,
    limit: 12
  };

  const queryStr = buildFilterQuery(filterParams);

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}jobs/category/${slug}?${queryStr}&${queryString}`,
    {
      cache: "no-store",
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
        "Content-Type": "application/json",
      },
    }
  );
  const posts = await res.json();

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <div className="custom_Container mt-24 w-full">
        <JobListingPage
          data={posts.data.jobs}
          totalCount={posts.data.count}
          pageNumber={page}
          location={{ lat: +lat, lng: +lng, city: cityValue }}
          categoryId={true}
          searchPage={false}
          filterParams={filterParams}
        />
      </div>
    </>
  );
};

export default Page;
