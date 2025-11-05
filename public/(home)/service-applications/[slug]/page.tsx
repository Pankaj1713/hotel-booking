"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getServiceApplicationByIdApi } from "@/api/user/ApiService";
import { Skeleton } from "@/components/ui/skeleton";
import CandidateCard from "@/components/lisiting/ServiceApplicationList";

const page = () => {
  const param = useParams();
  const id: any = param.slug;
  const [jobDetails, setJobDetails] = useState<any>([]);
  const [loading, setLoading] = useState(true);

  const getServiceDetails = async () => {
    setLoading(true);
    try {
      const response = await getServiceApplicationByIdApi(id);
      setJobDetails(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(true);
    }
  };

  useEffect(() => {
    getServiceDetails();
  }, []);

  const pendingData = jobDetails?.requestedBy?.filter(
    (item: any) => item.status === "pending"
  );

  const shortlistedData = jobDetails?.requestedBy?.filter(
    (item: any) => item.status === "shortlisted"
  );

  const hiredData = jobDetails?.requestedBy?.filter(
    (item: any) => item.status === "accepted"
  );

  const rejectedData = jobDetails?.requestedBy?.filter(
    (item: any) => item.status === "rejected"
  );

  return (
    <div className="custom_Container mt-24 w-full min-h-screen">
      {loading && (
        <div className="bg-white p-4">
          <Skeleton className="h-20 !rounded-none !border-none !shadow-none w-full mb-8" />
          <Skeleton className="h-20 !rounded-none !border-none !shadow-none w-full mb-8" />
          <Skeleton className="h-20 !rounded-none !border-none !shadow-none w-full mb-8" />
          <Skeleton className="h-20 !rounded-none !border-none !shadow-none w-full mb-8" />
          <Skeleton className="h-20 !rounded-none !border-none !shadow-none w-full mb-8" />
          <Skeleton className="h-20 !rounded-none !border-none !shadow-none w-full mb-8" />
          <Skeleton className="h-20 !rounded-none !border-none !shadow-none w-full mb-8" />
          <Skeleton className="h-20 !rounded-none !border-none !shadow-none w-full mb-8" />
          <Skeleton className="h-20 !rounded-none !border-none !shadow-none w-full mb-8" />
        </div>
      )}
      {!loading && (
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-[#1D1E1C]">
            {jobDetails?.title}
          </h2>
          <Tabs defaultValue="Applicants" className="w-full mt-12">
            <TabsList className="flex lg:flex-row md:flex-row sm:flex-col flex-col lg:h-12 md:h-12 sm:h-32 h-32">
              <TabsTrigger value="Applicants" className="w-full">
                Applicants
              </TabsTrigger>
              <TabsTrigger value="Accepted" className="w-full">
                Accept
              </TabsTrigger>
              {/* <TabsTrigger value="Shortlisted" className="w-full">
                Shortlisted
              </TabsTrigger> */}
              <TabsTrigger value="Rejected" className="w-full">
                Rejected
              </TabsTrigger>
            </TabsList>

            <TabsContent value="Applicants">
              <CandidateCard
                data={pendingData}
                jobId={jobDetails}
                getJobDetails={getServiceDetails}
              />
            </TabsContent>
            <TabsContent value="Accepted">
              <CandidateCard
                data={hiredData}
                jobId={jobDetails}
                getJobDetails={getServiceDetails}
              />
            </TabsContent>
            {/* <TabsContent value="Shortlisted">
              <CandidateCard
                data={shortlistedData}
                jobId={jobDetails}
                getJobDetails={getServiceDetails}
              />
            </TabsContent> */}
            <TabsContent value="Rejected">
              <CandidateCard
                data={rejectedData}
                jobId={jobDetails}
                getJobDetails={getServiceDetails}
              />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
};

export default page;
