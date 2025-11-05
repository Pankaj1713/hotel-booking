"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";

import {
  deleteJobApi,
  getJobApplicationApi,
  getJobDetailsApi,
  isCompleteRepostApi,
} from "@/api/user/ApiService";
import { Skeleton } from "@/components/ui/skeleton";
import emptyImage from "@/app/assets/images/empty.svg";
import PriceJob from "@/components/Modal/PriceJob";
import Link from "next/link";

const page = () => {
  const route = useRouter();
  const [jobDetails, setJobDetails] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [priceDeatils, setPriceDeatils] = useState<any>({});
  const [jobDetailsPrice, setJobDetailsPrice] = useState<any>({});
  const [loadingPrice, setLoadingPrice] = useState(false);

  const getJobDetails = async () => {
    setLoading(true);
    try {
      const response = await getJobApplicationApi();
      setJobDetails(response.data.data.jobs);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(true);
    }
  };

  const getJobDetailsPrice = async (id: any) => {
    setLoadingPrice(true);
    try {
      const response = await getJobDetailsApi(id);
      setJobDetailsPrice(response.data.data.job);
      setPriceDeatils(response.data.data.originalPrice);
      setLoadingPrice(false);
      setIsOpen(true);
    } catch (error) {
      console.error(error);
      setLoadingPrice(true);
    }
  };

  useEffect(() => {
    getJobDetails();
  }, []);

  const dateFormate = (data: any) => {
    const date = new Date(data);
    const options: any = { day: "2-digit", month: "short", year: "numeric" };
    const formattedDate = date.toLocaleDateString("en-GB", options);
    return formattedDate;
  };

  const repostHandler = async (id: string) => {
    setLoadingPrice(true);
    try {
      const response = await isCompleteRepostApi({ jobId: id });
      getJobDetailsPrice(id);
    } catch (error) {
      console.error(error);
      setLoadingPrice(false);
    }
  };

  // const handleDeleteJob = async (id: string) => {
  //   setDeleteLoading(true);
  //   try {
  //     const response = await deleteJobApi(id);
  //     toast.success("Job deleted successfully!");
  //     getJobDetails();
  //     setDeleteLoading(false);
  //   } catch (error) {
  //     console.log(error);
  //     setDeleteLoading(false);
  //   }
  // };

  return (
    <div className="custom_Container mt-24 mb-12 min-h-[600px]">
      <h2 className="text-2xl md:text-3xl font-bold mb-6">My Jobs & Applicants</h2>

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
                  Job Title
                </th>
                <th className="px-4 py-3 border-b border-r border-gray-300">
                  Job Status
                </th>
                <th className="px-4 py-3 border-b border-r border-gray-300">
                  Date Posted
                </th>
                <th className="px-4 py-3 border-b border-r border-gray-300">
                  Applicants
                </th>
                <th className="px-4 py-3 border-b border-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {jobDetails?.map((job: any, index: any) => (
                <tr key={job._id} className="text-gray-800">
                  <td className="px-4 py-3 border-b border-r border-gray-300">{`0${
                    index + 1
                  }`}</td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">
                    <Link
                      href={`/job-preview?id=${job._id}`}
                      className="flex items-center gap-2"
                    >
                      <img
                        src={job?.imageUrl[0]}
                        alt="User Profile"
                        className="w-10 h-10 object-cover rounded-md"
                      />
                      <span className="text-sm md:text-base">{job.title}</span>
                    </Link>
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
                    {dateFormate(job.updatedAt)}
                  </td>
                  <td className="px-4 py-3 border-b border-r border-gray-300">
                    {job.appliedBy.length}
                  </td>
                  <td className="px-4 py-3 border-b border-gray-300">
                    <div className="flex flex-wrap gap-2 items-center">
                      {job.appliedBy.length > 0 ? (
                        <button
                          className="flex items-center gap-1 px-3 py-2 border border-[#1D1E1C] text-[#1D1E1C] rounded transition text-sm"
                          onClick={() =>
                            route.push(`/job-applications/${job._id}`)
                          }
                        >
                          <svg
                            width="16"
                            height="16"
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
                      ) : (
                        <p className="text-sm text-gray-500">No Applicants</p>
                      )}
                      {(job?.isExpire || job?.isCompleted) && (
                        <button
                          className="flex items-center gap-1 px-3 py-2 border border-[#1D1E1C] text-[#1D1E1C] rounded transition text-sm"
                          onClick={() => repostHandler(job?._id)}
                          disabled={loadingPrice}
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 17 17"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M8.50111 2.125C12.3205 2.125 15.4981 4.87316 16.1643 8.5C15.4981 12.1268 12.3205 14.875 8.50111 14.875C4.68165 14.875 1.50409 12.1268 0.837891 8.5C1.50409 4.87316 4.68165 2.125 8.50111 2.125ZM8.50111 13.4583C11.5013 13.4583 14.0686 11.3702 14.7184 8.5C14.0686 5.62985 11.5013 3.54167 8.50111 3.54167C5.50082 3.54167 2.93355 5.62985 2.2837 8.5C2.93355 11.3702 5.50082 13.4583 8.50111 13.4583ZM8.50111 11.6875C6.74067 11.6875 5.31358 10.2604 5.31358 8.5C5.31358 6.73959 6.74067 5.3125 8.50111 5.3125C10.2615 5.3125 11.6886 6.73959 11.6886 8.5C11.6886 10.2604 10.2615 11.6875 8.50111 11.6875ZM8.50111 10.2708C9.4791 10.2708 10.2719 9.478 10.2719 8.5C10.2719 7.522 9.4791 6.72917 8.50111 6.72917C7.52311 6.72917 6.73025 7.522 6.73025 8.5C6.73025 9.478 7.52311 10.2708 8.50111 10.2708Z"
                              fill="#1D1E1C"
                            />
                          </svg>
                          {loadingPrice ? "Loading..." : "Repost"}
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
        <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[60vh] mx-auto text-center px-4">
          <Image src={emptyImage} alt="empty" width={164} height={160} />
          <h1 className="text-2xl md:text-3xl font-bold text-secondary">
            No Result Found
          </h1>
        </div>
      )}
      {isOpen && (
        <PriceJob
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          jobDetails={jobDetailsPrice}
          priceDeatils={priceDeatils}
        />
      )}
    </div>
  );
};

export default page;
