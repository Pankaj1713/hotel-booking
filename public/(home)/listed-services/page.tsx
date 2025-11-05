import React from "react";

import Link from "next/link";
import { cookies } from "next/headers";

import SelfJobListingPage from "@/components/lisiting/SelfJob";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Page = async ({ searchParams }: any) => {
  const type = searchParams?.type;

  // Get token from cookies
  const cookieStore :any = cookies();
  const token= cookieStore.get("token")?.value;

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}service/service-type?serviceType=${type ? type : "active"}`,
    {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    }
  );

  const posts = await res.json();

  return (
    <div className="custom_Container mt-24 w-full">
      <h1 className="text-2xl mb-6 font-bold text-[#1D1E1C]">Listed Services</h1>
      <Tabs defaultValue="Posted" className="w-full mt-4">
        <TabsList className="w-full">
          <Link href="/listed-services?type=active" passHref className="w-full">
            <TabsTrigger value="Posted" className="w-full">
              Posted
            </TabsTrigger>
          </Link>
          <Link href="/listed-services?type=completed" passHref className="w-full">
            <TabsTrigger value="Completed" className="w-full">
              Completed/Expired
            </TabsTrigger>
          </Link>
          <Link href="/listed-services?type=draft" passHref className="w-full">
            <TabsTrigger value="Drafts" className="w-full">
              Drafts
            </TabsTrigger>
          </Link>
        </TabsList>

        <TabsContent value="Posted">
          <SelfJobListingPage
            data={posts.data}
            type="services"
          />
        </TabsContent>
        <TabsContent value="Completed">
          <SelfJobListingPage
            data={posts.data}
            type="services"
          />
        </TabsContent>
        <TabsContent value="Drafts">
          <SelfJobListingPage
            data={posts.data}
            type="services"
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Page;
