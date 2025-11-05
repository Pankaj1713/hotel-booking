"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";

import { getServiceApplicatiomAll } from "@/api/user/ApiService";
import { Skeleton } from "@/components/ui/skeleton";
import emptyImage from "@/app/assets/images/empty.svg";
import JobCompleteHired from "@/components/Modal/JobCompleteHired";

const page = () => {
  const route = useRouter();
  const [jobDetails, setJobDetails] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [jobId, setJobId] = useState<any>("");
  const [openCompleteModal, setOpenCompleteModal] = useState(false);
  const [userId, setUserId] = useState<any>("");

  const getServiceDetails = async () => {
    setLoading(true);
    try {
      const response = await getServiceApplicatiomAll();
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

  const dateFormate = (data: any) => {
    const date = new Date(data);
    const options: any = { day: "2-digit", month: "short", year: "numeric" };
    const formattedDate = date.toLocaleDateString("en-GB", options);
    return formattedDate;
  };

  return (
    <div className="custom_Container mt-24 mb-12 min-h-[600px]">
    <h2 className="text-2xl md:text-3xl font-bold mb-6">Services I requested</h2>

      {loading &&
        [...Array(6)].map((_, index) => (
          <div
            key={index}
            className="bg-white p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mb-4 border rounded-xl"
          >
            <Skeleton className="h-4 w-1/2 sm:w-full !rounded-none !border-none !shadow-none" />
            <Skeleton className="h-4 w-2/3 sm:w-full !rounded-none !border-none !shadow-none" />
            <Skeleton className="h-4 w-2/3 sm:w-full !rounded-none !border-none !shadow-none" />
            <Skeleton className="h-4 w-2/3 sm:w-full !rounded-none !border-none !shadow-none" />
            <Skeleton className="h-4 w-2/3 sm:w-full !rounded-none !border-none !shadow-none" />
          </div>
        ))}

      {!loading && jobDetails.length > 0 && (
        <div className="overflow-x-auto rounded-[30px] border border-gray-300">
        <table className="min-w-[800px] w-full text-sm text-left border-separate border-spacing-0">
          <thead>
              <tr className="bg-gray-100 text-gray-700">
                <th className="px-4 py-3 border-b border-r border-gray-300 first:rounded-tl-[30px] last:rounded-tr-[30px]">
                  SR. NO.
                </th>
                <th className="px-4 py-3 border-b border-r border-gray-300">
                  Service Title
                </th>
                <th className="px-4 py-3 border-b border-r border-gray-300">
                  Service Status
                </th>
                <th className="px-4 py-3 border-b border-r border-gray-300">
                  Requested Date
                </th>
                <th className="px-4 py-3 border-b border-r border-gray-300">
                  Request Status
                </th>
                <th className="px-4 py-3 border-b border-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobDetails.map((job: any, index: number) => (
                <tr key={job._id} className="text-gray-800">
                  <td className="px-4 py-3 border-b border-r border-gray-300">{`0${
                    index + 1
                  }`}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">
                    <div className="flex items-center gap-2">
                      <img
                        src={job?.imageUrl[0]}
                        alt="User Profile"
                        className="w-10 h-10 md:w-12 md:h-12 object-cover rounded-md"
                      />
                      <span className="text-xs md:text-sm">{job.title}</span>
                    </div>
                  </td>
                  <td
                    className={`px-4 py-3 border-b border-r border-gray-300 font-semibold ${
                      job.isExpire
                        ? "text-red-500"
                        : job.isCompleted
                        ? "text-yellow-500"
                        : job.isActive
                        ? "text-green-500"
                        : "text-gray-500"
                    }`}
                  >
                    {job.isExpire
                      ? "Expired"
                      : job.isCompleted
                      ? "Completed"
                      : job.isActive
                      ? "Live"
                      : "Payment Pending"}
                  </td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">
                    {dateFormate(job.requestedBy[0]?.requestedAt)}
                  </td>
                  {job.requestedBy[0]?.status === "pending" ? (
                    <td className="px-4 py-3 border-b border-r border-gray-300 text-[#F4B60A] font-semibold">
                      Pending
                    </td>
                  ) : job.requestedBy[0]?.status === "accepted" ? (
                    <td className="px-4 py-3 border-b border-r border-gray-300 text-green-500 font-semibold">
                      Accepted
                    </td>
                  ) : job.requestedBy[0]?.status === "shortlisted" ? (
                    <td className="px-4 py-3 border-b border-r border-gray-300 text-[#1D1E1C] font-semibold">
                      Shortlisted
                    </td>
                  ) : (
                    <td className="px-4 py-3 border-b border-r border-gray-300 text-red-500 font-semibold">
                      Rejected
                    </td>
                  )}
                  <td className="px-4 py-3 border-b border-gray-300">
                    <div className="flex flex-wrap gap-2">
                      {job.requestedBy.length > 0 && (
                        <button
                          className="flex items-center gap-1 px-3 py-2 border border-[#1D1E1C] text-[#1D1E1C] rounded text-xs md:text-sm transition"
                          onClick={() => route.push(`/service/${job.slug}`)}
                        >
                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 17 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M8.50111 2.125C12.3205 2.125 15.4981 4.87316 16.1643 8.5C15.4981 12.1268 12.3205 14.875 8.50111 14.875C4.68165 14.875 1.50409 12.1268 0.837891 8.5C1.50409 4.87316 4.68165 2.125 8.50111 2.125ZM8.50111 13.4583C11.5013 13.4583 14.0686 11.3702 14.7184 8.5C14.0686 5.62985 11.5013 3.54167 8.50111 3.54167C5.50082 3.54167 2.93355 5.62985 2.2837 8.5C2.93355 11.3702 5.50082 13.4583 8.50111 13.4583ZM8.50111 11.6875C6.74067 11.6875 5.31358 10.2604 5.31358 8.5C5.31358 6.73959 6.74067 5.3125 8.50111 5.3125C10.2615 5.3125 11.6886 6.73959 11.6886 8.5C11.6886 10.2604 10.2615 11.6875 8.50111 11.6875ZM8.50111 10.2708C9.4791 10.2708 10.2719 9.478 10.2719 8.5C10.2719 7.522 9.4791 6.72917 8.50111 6.72917C7.52311 6.72917 6.73025 7.522 6.73025 8.5C6.73025 9.478 7.52311 10.2708 8.50111 10.2708Z"
                              fill="#1D1E1C"
                            />
                          </svg>
                          View
                        </button>
                      )}
                      {
                        job.requestedBy[0].status === "accepted" && (
                          <button
                            className="flex items-center gap-1 px-3 py-2 border border-[#1D1E1C] text-[#1D1E1C] rounded transition"
                            onClick={() => {
                              setOpenCompleteModal(true);
                              setJobId(job._id);
                              setUserId(job.postedBy);
                            }}
                          >
                            <Star
                              fill={"none"}
                              strokeWidth={1.5}
                              className="w-4 h-4"
                            />
                            Rating
                          </button>
                        )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!loading && jobDetails.length === 0 && (
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[60vh] mx-auto">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="mx-auto text-3xl font-bold text-secondary">
            No Result Found
          </h1>
        </div>
      )}
       {openCompleteModal && (
        <JobCompleteHired
          isOpen={openCompleteModal}
          onClose={() => setOpenCompleteModal(false)}
          jobId={jobId}
          userId={userId}
          job={false}
        />
      )}
    </div>
  );
};

export default page;
