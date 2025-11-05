import React from "react";
import type { Metadata, ResolvingMetadata } from "next";
import Head from "next/head";
import Link from "next/link";
import { cookies } from "next/headers";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import JobListingPage from "@/components/lisiting/Job";
import ServiceListingPage from "@/components/lisiting/Service";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
  { searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { type } = await searchParams;

  if (type === "services") {
    return {
      title: "Find Local Services | BzyBe Providers",
      description:
        "Discover trusted local service providers—beauty, wellness, tutoring, pet care, home repair, and more. See ratings and book with ease.",
      openGraph: {
        title: "Find Local Services | BzyBe Providers",
        description:
          "Discover trusted local service providers—beauty, wellness, tutoring, pet care, home repair, and more. See ratings and book with ease.",
        url: "https://www.bzybe.com/job-service",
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

  // Default to jobs
  return {
    title: "Find Local Jobs Near You | BzyBe",
    description:
      "Browse local job listings across all categories—retail, hospitality, caregiving, tutoring, tech, and more. Flexible, part-time, and temp roles available.",
    openGraph: {
      title: "Find Local Jobs Near You | BzyBe",
      description:
        "Browse local job listings across all categories—retail, hospitality, caregiving, tutoring, tech, and more. Flexible, part-time, and temp roles available.",
      url: "https://www.bzybe.com/job-service",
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

const Page = async ({ searchParams }: any) => {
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
    type = "jobs",
  } = searchParams;

  const employmentTypeRaw = searchParams?.employmentType;
  const employmentType = Array.isArray(employmentTypeRaw)
    ? employmentTypeRaw
    : employmentTypeRaw
    ? [employmentTypeRaw]
    : [];

  const queryString = employmentType
    .map((value, index) => `employmentType[${index}]=${value}`)
    .join("&");

  const pageNumber = typeof page === "string" ? parseInt(page) : 1;

  const lat = latitude || locationFromCookie?.lat;
  const lng = longitude || locationFromCookie?.lng;
  const cityValue = city || locationFromCookie?.city;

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
    limit: 12,
  };

  const queryStr = buildFilterQuery(filterParams);

  const headers = {
    Authorization: token ? `Bearer ${token}` : "",
    "Content-Type": "application/json",
  };

  const [resJobs, resServices] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_API_URL}jobs?${queryStr}&${queryString}`, {
      cache: "no-store",
      headers,
    }),
    fetch(`${process.env.NEXT_PUBLIC_API_URL}service?${queryStr}`, {
      cache: "no-store",
      headers,
    }),
  ]);

  const jobsData = await resJobs.json();
  const serviceData = await resServices.json();

  const plainSearchParams: Record<string, string> = {};
  Object.entries(searchParams || {}).forEach(([key, value]) => {
    if (typeof value === "string") {
      plainSearchParams[key] = value;
    }
  });

  const jsonLd =
    type === "services"
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Local Service Listings",
          url: "https://www.bzybe.com/job-service",
          itemListElement: [],
        }
      : {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Local Job Listings",
          url: "https://www.bzybe.com/job-service",
          itemListElement: [],
        };

  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <div className="custom_Container mt-24 w-full">
        <Tabs
          defaultValue={type === "services" ? "Services" : "Jobs"}
          className="w-full mt-12"
        >
          <TabsList className="w-full">
            <Link
              href={`/job-service?${new URLSearchParams({
                ...plainSearchParams,
                page: "1",
                type: "jobs",
              }).toString()}`}
              className="w-full"
            >
              <TabsTrigger value="Jobs" className="w-full">
                Jobs
              </TabsTrigger>
            </Link>

            <Link
              href={`/job-service?${new URLSearchParams({
                ...plainSearchParams,
                page: "1",
                type: "services",
              }).toString()}`}
              className="w-full"
            >
              <TabsTrigger value="Services" className="w-full">
                Services
              </TabsTrigger>
            </Link>
          </TabsList>

          <TabsContent value="Jobs">
            <JobListingPage
              data={jobsData?.data?.jobs}
              totalCount={jobsData?.data?.count}
              pageNumber={page}
              categoryId={false}
              searchPage={false}
              location={{ lat: +lat, lng: +lng, city: cityValue }}
              filterParams={filterParams}
            />
          </TabsContent>

          <TabsContent value="Services">
            <ServiceListingPage
              data={serviceData?.data?.services}
              totalCount={serviceData?.data?.count}
              pageNumber={page}
              categoryId={false}
              searchPage={false}
              location={{ lat: +lat, lng: +lng, city: cityValue }}
              filterParams={filterParams}
            />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
};

export default Page;
