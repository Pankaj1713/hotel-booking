import React from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FavoriteJobListingPage from "@/components/lisiting/FavoriteJobService";

const Page = async () => {
  return (
    <div className="custom_Container mt-24 w-full">
      <Tabs defaultValue="Jobs" className="w-full mt-12">
        <TabsList className="w-full">
          <TabsTrigger value="Jobs" className="w-full">
            Jobs
          </TabsTrigger>
          <TabsTrigger value="Services" className="w-full">
            Services
          </TabsTrigger>
        </TabsList>

        <TabsContent value="Jobs">
          <FavoriteJobListingPage type="jobs" />
        </TabsContent>
        <TabsContent value="Services">
          <FavoriteJobListingPage type="services" />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Page;
