import React from "react";

import Link from "next/link";
import { cookies } from "next/headers";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import JobListingPage from "@/components/lisiting/Job";
import ServiceListingPage from "@/components/lisiting/Service";

const Page = async ({ searchParams }: any) => {
  const cookieStore: any = cookies();
  const token = cookieStore.get("token")?.value;
  const pageParam = searchParams?.page;
  const searchParam = searchParams?.search;
  const type = searchParams?.type;
  const pageNumber = typeof pageParam === "string" ? parseInt(pageParam) : 1;

  const locationRes = cookieStore.get("address")?.value;
  const locationFromCookie = locationRes ? JSON.parse(locationRes) : null;

  const lat = locationFromCookie?.lat;
  const lng = locationFromCookie?.lng;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}jobs/master-search?page=${
      pageNumber - 1
    }&limit=12&latitude=${lat}&longitude=${lng}&radius=1000&search=${searchParam ? searchParam : ""}`,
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
    <div className="custom_Container mt-24 w-full">
      <Tabs
        defaultValue={type === "services" ? "Services" : "Jobs"}
        className="w-full mt-12"
      >
        <TabsList className="w-full">
          <Link
            href={`/search${
              searchParam ? `?search=${searchParam}&type=jobs` : ""
            }`}
            passHref
            className="w-full"
          >
            <TabsTrigger value="Jobs" className="w-full">
              Jobs
            </TabsTrigger>
          </Link>
          <Link
            href={`/search${
              searchParam ? `?search=${searchParam}&type=services` : ""
            }`}
            passHref
            className="w-full"
          >
            <TabsTrigger value="Services" className="w-full">
              Services
            </TabsTrigger>
          </Link>
        </TabsList>

        <TabsContent value="Jobs">
          <JobListingPage
            data={posts.data.jobs}
            totalCount={posts.data.jobCount}
            pageNumber={pageParam ? pageParam : 1}
            location={{
              lat: lat
                ? lat
                : 39.8283,
              lng: lng
                ? lng
                : -98.5795,
            }}
            categoryId={false}
            searchPage={true}
          />
        </TabsContent>
        <TabsContent value="Services">
          <ServiceListingPage
            data={posts.data.services}
            totalCount={posts.data.serviceCount}
            pageNumber={pageParam ? pageParam : 1}
            location={{
              lat: lat
                ? lat
                : 39.8283,
                lng: lng
                ? lng
                : -98.5795,
            }}
            categoryId={false}
            searchPage={true}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Page;
