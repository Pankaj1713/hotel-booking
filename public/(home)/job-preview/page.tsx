"use client";

import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  getJobDetailsApiPreview,
  isCompleteJobApi,
  isCompleteRepostApi,
  isFreePostApi,
} from "@/api/user/ApiService";
import { Skeleton } from "@/components/ui/skeleton";
import Price from "@/components/Modal/PriceJob";
import JobComplete from "@/components/Modal/JobComplete";

const JobPreview = () => {
  const route = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const id: any = searchParams.get("id");
  const [jobDetails, setJobDetails] = useState<any>({});
  const [priceDeatils, setPriceDeatils] = useState<any>({});
  const [isCompletedLoading, setIsCompletedLoading] = useState(false);
  const [openCompleteModal, setOpenCompleteModal] = useState(false);
  const [repostLoading, setRepostLoading] = useState(false);
  const [loadingFreePost, setLoadingFreePost] = useState(false);

  const getJobDetails = async () => {
    setLoading(true);
    try {
      const response = await getJobDetailsApiPreview(id);
      setJobDetails(response.data.data.job);
      setPriceDeatils(response.data.data.originalPrice);
      setLoading(false);
      return response.data.data.job;
    } catch (error) {
      console.error(error);
      setLoading(true);
    }
  };

  const handleIsComplete = async (id: string) => {
    setIsCompletedLoading(true);
    try {
      const response = await isCompleteJobApi({ jobId: id, isCompleted: true });
      setIsCompletedLoading(false);
      getJobDetails();
    } catch (error) {
      console.error(error);
      setIsCompletedLoading(false);
    }
  };

  useEffect(() => {
    getJobDetails();
  }, []);

  const repostHandler = async () => {
    setRepostLoading(true);
    try {
      const response = await isCompleteRepostApi({ jobId: id });
      const resposejob : any = await getJobDetails();
      setRepostLoading(false);
      if (resposejob?.isFree) {
        jobFreeHandler();
      } else {
        setIsOpen(true);
      }
    } catch (error) {
      console.error(error);
      setRepostLoading(false);
    }
  };

  const jobFreeHandler = async () => {
    setLoadingFreePost(true);
    try {
      const response = await isFreePostApi({
        resourceId: id,
        resourceType: "job",
      });
      route.push(`/listed-jobs`);
      toast.success("Job posted successfully");
    } catch (error) {
      console.error(error);
      setLoadingFreePost(false);
    }
  };

  if (loading) {
    return (
      <div className="custom_Container mt-24 flex flex-col justify-center items-center gap-4 mb-8">
        <Skeleton className=" female-profile-card discover-card-loader" />
        <div className="w-full flex flex-row items-center gap-4">
          <Skeleton className="female-profile-card discover-card-loader-1" />
          <Skeleton className="female-profile-card discover-card-loader-2" />
        </div>
      </div>
    );
  }

  return (
    <div className="custom_Container mt-24">
      <div className="bg-[#fbf4d0] text-[#EBD04D] font-bold py-4 px-4 rounded-md mb-6 flex items-center justify-between">
        <h2>Job Preview</h2>
        <h2
          className={`font-semibold ${
            jobDetails.isExpire
              ? "text-red-500"
              : jobDetails.isReported
              ? "text-red-500"
              : jobDetails.isDeleted
              ? "text-red-500"
              : jobDetails.isCompleted
              ? "text-yellow-500"
              : jobDetails.isActive && "text-green-500"
          }`}
        >
          {jobDetails.isExpire
            ? "Expired"
            : jobDetails.isReported
            ? "Reported"
            : jobDetails.isDeleted
            ? "Deleted"
            : jobDetails.isCompleted
            ? "Completed"
            : jobDetails.isActive && "Active"}
        </h2>
      </div>

      <div>
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold mb-4">{jobDetails?.title}</h1>
          {jobDetails?.isActive && (
            <div
              className="flex items-center justify-between gap-1 cursor-pointer"
              onClick={() => route.push(`/post-job?id=${id}`)}
            >
              <p className="text-sm text-[#1D1E1C]">Edit</p>
              <svg
                width="36"
                height="30"
                viewBox="0 0 36 37"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="0.5"
                  y="1"
                  width="35"
                  height="35"
                  rx="17.5"
                  fill="white"
                />
                <rect
                  x="0.5"
                  y="1"
                  width="35"
                  height="35"
                  rx="17.5"
                  stroke="#E5E5E5"
                />
                <path
                  d="M20.7959 16.6821L19.7353 15.6214L12.75 22.6067V23.6674H13.8107L20.7959 16.6821ZM21.8566 15.6214L22.9172 14.5608L21.8566 13.5001L20.7959 14.5608L21.8566 15.6214ZM14.432 25.1674H11.25V21.9854L21.3263 11.9091C21.6192 11.6162 22.094 11.6162 22.3869 11.9091L24.5083 14.0304C24.8012 14.3233 24.8012 14.7982 24.5083 15.0911L14.432 25.1674Z"
                  fill="#1D1E1C"
                />
              </svg>
            </div>
          )}

          {(jobDetails?.isCompleted || jobDetails?.isExpire) && (
            <div
              className="flex items-center justify-between gap-1 cursor-pointer"
              onClick={repostHandler}
            >
              <p className="text-sm text-[#1D1E1C]">
                {repostLoading ? "Loading..." : "Repost"}
              </p>
              <svg
                width="36"
                height="37"
                viewBox="0 0 36 37"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="0.5"
                  y="1"
                  width="35"
                  height="35"
                  rx="17.5"
                  fill="white"
                />
                <rect
                  x="0.5"
                  y="1"
                  width="35"
                  height="35"
                  rx="17.5"
                  stroke="#E5E5E5"
                />
                <path
                  d="M18 12.5C15.9386 12.5 14.1188 13.5397 13.0383 15.125H15V16.625H10.5V12.125H12V13.9995C13.3679 12.1787 15.5457 11 18 11C22.1421 11 25.5 14.3579 25.5 18.5H24C24 15.1863 21.3137 12.5 18 12.5ZM12 18.5C12 21.8137 14.6863 24.5 18 24.5C20.0615 24.5 21.8812 23.4603 22.9617 21.875H21V20.375H25.5V24.875H24V23.0005C22.6321 24.8212 20.4543 26 18 26C13.8579 26 10.5 22.6421 10.5 18.5H12Z"
                  fill="#1D1E1C"
                />
              </svg>
            </div>
          )}
        </div>

        <div className="relative mb-6">
          <Carousel>
            <CarouselContent>
              {jobDetails?.imageUrl?.map((url: any, index: any) => (
                <CarouselItem className="cursor-pointer" key={index}>
                  <img
                    src={url}
                    alt={index}
                    className="w-full h-[400px] object-cover rounded-lg"
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>

        <div className="flex items-center gap-16">
          <div className="flex items-center gap-2">
            <svg
              width="22"
              height="22"
              viewBox="0 0 22 22"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M11.004 1.38037C16.3188 1.38037 20.629 5.69059 20.629 11.0054C20.629 16.3203 16.3188 20.6305 11.004 20.6305C5.68913 20.6305 1.37891 16.3203 1.37891 11.0054C1.37891 5.69059 5.68913 1.38037 11.004 1.38037ZM9.0052 14.1317L6.64875 11.7733C6.24729 11.3716 6.24721 10.7166 6.64875 10.315C7.05037 9.91342 7.70834 9.91593 8.10704 10.315L9.76833 11.9775L13.901 7.84483C14.3027 7.44321 14.9578 7.44321 15.3593 7.84483C15.761 8.24637 15.7604 8.90206 15.3593 9.30312L10.4963 14.1662C10.0952 14.5672 9.43954 14.5678 9.038 14.1662C9.02672 14.1549 9.01584 14.1434 9.0052 14.1317Z"
                fill="#00BA00"
              />
            </svg>{" "}
            <span className="text-[#1D1E1C] font-medium">
              {jobDetails?.category?.name}
            </span>
          </div>
          {jobDetails?.subCategory && (
            <div className="flex items-center gap-2">
              <svg
                width="22"
                height="22"
                viewBox="0 0 22 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M11.004 1.38037C16.3188 1.38037 20.629 5.69059 20.629 11.0054C20.629 16.3203 16.3188 20.6305 11.004 20.6305C5.68913 20.6305 1.37891 16.3203 1.37891 11.0054C1.37891 5.69059 5.68913 1.38037 11.004 1.38037ZM9.0052 14.1317L6.64875 11.7733C6.24729 11.3716 6.24721 10.7166 6.64875 10.315C7.05037 9.91342 7.70834 9.91593 8.10704 10.315L9.76833 11.9775L13.901 7.84483C14.3027 7.44321 14.9578 7.44321 15.3593 7.84483C15.761 8.24637 15.7604 8.90206 15.3593 9.30312L10.4963 14.1662C10.0952 14.5672 9.43954 14.5678 9.038 14.1662C9.02672 14.1549 9.01584 14.1434 9.0052 14.1317Z"
                  fill="#00BA00"
                />
              </svg>{" "}
              <span className="text-[#1D1E1C] font-medium">
                {" "}
                {jobDetails?.subCategory?.name}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8 mt-4">
          <div className="lg:col-span-3 text-sm text-gray-700 space-y-4">
            <div
              className="description"
              dangerouslySetInnerHTML={{ __html: jobDetails?.description }}
            />
          </div>

          <div className="space-y-4">
            {jobDetails?.isActive && (
              <div className="bg-white border border-[#E5E5E5] p-4 px-6 rounded-lg shadow text-center flex flex-col gap-2 justify-between items-center">
                <h3 className="font-semibold">Mark job as completed</h3>
                <p className="text-sm text-gray-500">
                  If the job is finished or no longer needed, please mark it as
                  completed.
                </p>
                <button
                  className="mt-3 w-full bg-[#EBD04D] font-medium py-2 rounded text-white"
                  onClick={() => handleIsComplete(jobDetails?._id)}
                >
                  {isCompletedLoading ? "Loading..." : "Job Completed"}
                </button>
              </div>
            )}

            {/* {!jobDetails?.isDraft && <button
                className="mt-3 w-full bg-primary font-medium py-2 rounded text-white"
                onClick={() => setOpenCompleteModal(true)}
              >
                Review your recent hire
              </button>} */}

            <div className="bg-white p-4 border border-[#E5E5E5] rounded-lg shadow space-y-3 text-sm text-gray-700">
              <div className="flex items-center  gap-2">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13.9049 14.2617C16.6341 14.2617 18.5539 9.99147 18.5539 7.67734C18.5539 5.11416 16.4681 3.02832 13.9049 3.02832C11.3417 3.02832 9.25586 5.11416 9.25586 7.67734C9.25586 9.99147 11.1705 14.2617 13.9049 14.2617Z"
                    fill="#EBD04D"
                  />
                  <path
                    d="M5.00122 26.5846H9.25587V23.2276C9.25587 22.9422 9.48937 22.7087 9.77475 22.7087C10.0601 22.7087 10.2936 22.9422 10.2936 23.2276V26.5846H14.8181V21.5309C14.8181 20.0781 15.9959 18.9003 17.4487 18.9003H18.087C18.1751 17.6187 19.1765 16.5861 20.4478 16.4564C19.4464 15.5847 18.1596 15.0918 16.7846 15.0918C16.6186 15.0918 16.4629 15.1748 16.3643 15.3097L13.9049 18.7238L11.4403 15.3097C11.3417 15.1748 11.186 15.0918 11.02 15.0918C8.18185 15.0918 5.79506 17.2191 5.46818 20.0106L4.48754 25.9827C4.4616 26.1332 4.50307 26.2837 4.60167 26.403C4.70024 26.5172 4.84555 26.5846 5.00122 26.5846Z"
                    fill="#EBD04D"
                  />
                  <path
                    d="M19.1191 19.0768V19.9381H17.4484C16.5715 19.9381 15.8555 20.6541 15.8555 21.531V27.3786C15.8555 28.2555 16.5715 28.9715 17.4484 28.9715H27.369C28.2459 28.9715 28.962 28.2555 28.962 27.3786V21.531C28.962 20.6541 28.2459 19.9381 27.369 19.9381H25.6983V19.0768C25.6983 18.1947 24.9823 17.4839 24.1002 17.4839H20.7172C19.8352 17.4839 19.1191 18.1947 19.1191 19.0768ZM20.1569 19.0768C20.1569 18.7707 20.4111 18.5216 20.7172 18.5216H24.1002C24.4063 18.5216 24.6606 18.7707 24.6606 19.0768V19.9381H20.1569V19.0768Z"
                    fill="#EBD04D"
                  />
                </svg>
                <span className="text-[#5E5E5E]">
                  Employment type:{" "}
                  <strong>
                    {jobDetails?.employmentType === "full-time"
                      ? "Full Time"
                      : "Part Time"}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M16 4C11.038 4 7 8.066 7 13.065C7 20.168 15.154 27.502 15.501 27.81C15.644 27.937 15.822 28 16 28C16.178 28 16.356 27.937 16.499 27.811C16.846 27.502 25 20.168 25 13.065C25 8.066 20.962 4 16 4ZM16 18C13.243 18 11 15.757 11 13C11 10.243 13.243 8 16 8C18.757 8 21 10.243 21 13C21 15.757 18.757 18 16 18Z"
                    fill="#EBD04D"
                  />
                </svg>

                <span className="text-[#5E5E5E]">
                  Location type:{" "}
                  <strong>
                    {jobDetails?.locationType === "remote"
                      ? "Remote"
                      : jobDetails?.locationType === "in-person"
                      ? "In person"
                      : "Hybrid"}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M26.2141 26.5938V19.0924H18.1349V26.5938H16.7286V17.6862H21.4714V9.66616H19.8905V6.52408H18.1016V4H16.6953V6.52408H14.9064V9.66616H13.3255V26.5938H11.9193V12.8083H5.78589V26.5938H4V28H28V26.5938H26.2141ZM18.2664 11.402H19.6726V12.8083H18.2664V11.402ZM18.2664 14.5441H19.6726V15.9504H18.2664V14.5441ZM9.52464 26.0423H8.11839V24.636H9.52464V26.0423ZM9.52464 22.6783H8.11839V21.272H9.52464V22.6783ZM9.52464 19.3143H8.11839V17.9081H9.52464V19.3143ZM9.52464 15.9504H8.11839V14.5441H9.52464V15.9504ZM16.5305 15.9504H15.1243V14.5441H16.5305V15.9504ZM16.5305 12.8083H15.1243V11.402H16.5305V12.8083ZM16.6953 8.25991H18.1015V9.66616H16.6953V8.25991ZM21.2967 26.5938H19.8905V20.95H21.2967V26.5938ZM24.4585 26.5938H23.0523V20.95H24.4585V26.5938Z"
                    fill="#EBD04D"
                  />
                </svg>

                <span className="text-[#5E5E5E]">
                  Address: <strong>{jobDetails?.address?.name}</strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 32 32"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M5.65695 21.375C5.57861 21.375 5.50824 21.4069 5.45757 21.4576C5.4069 21.5096 5.375 21.58 5.375 21.657C5.375 21.7339 5.4069 21.8047 5.45757 21.8563C5.50824 21.907 5.57861 21.9375 5.65695 21.9375C5.73389 21.9375 5.80473 21.907 5.85493 21.8563C5.90701 21.8043 5.9375 21.7339 5.9375 21.657C5.9375 21.58 5.90701 21.5092 5.85493 21.4576C5.80473 21.4069 5.73436 21.375 5.65695 21.375Z"
                    fill="#EBD04D"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M7.64118 20.0625H3.67132C3.64217 20.0625 3.61497 20.0751 3.59553 20.0955C3.57464 20.1148 3.5625 20.142 3.5625 20.1711V27.765C3.5625 27.795 3.57464 27.8227 3.59553 27.842C3.61497 27.8624 3.64217 27.875 3.67132 27.875H7.64118C7.6713 27.875 7.69754 27.8624 7.71842 27.842C7.73786 27.8227 7.75 27.7955 7.75 27.765V20.1711C7.75 20.142 7.73737 20.1148 7.71842 20.0955C7.69754 20.0746 7.6713 20.0625 7.64118 20.0625ZM6.44857 22.4841C6.246 22.6862 5.96521 22.8122 5.65674 22.8122C5.3468 22.8122 5.06747 22.6857 4.86344 22.4841C4.66087 22.282 4.53554 22.0034 4.53554 21.6942C4.53554 21.385 4.66087 21.1064 4.86344 20.9043C5.06747 20.7007 5.3468 20.5762 5.65674 20.5762C5.96521 20.5762 6.246 20.7012 6.44857 20.9043C6.65115 21.1064 6.77648 21.385 6.77648 21.6942C6.77648 22.0034 6.65115 22.282 6.44857 22.4841Z"
                    fill="#EBD04D"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M16.0701 8.20703C16.3298 8.27288 16.6098 8.32517 16.9092 8.36487C17.2731 8.41135 17.6713 8.4375 18.0943 8.4375C18.5172 8.4375 18.914 8.41135 19.2793 8.36487C19.5773 8.32517 19.8587 8.27288 20.1184 8.20703L21.3437 5.37267C21.5384 4.92239 21.4222 4.41449 21.0675 4.09494C20.7846 3.84123 20.381 3.80685 20.0593 4.01263L19.7531 4.20872C19.4731 4.38738 19.134 4.38738 18.8534 4.20872L18.5429 4.00972C18.2629 3.83009 17.9247 3.83009 17.6447 4.00972L17.3327 4.20872C17.0526 4.38738 16.7145 4.38738 16.4344 4.20872L16.1268 4.01263C15.807 3.80685 15.4015 3.84123 15.1186 4.09494C14.7654 4.41449 14.6491 4.92239 14.8439 5.37267L16.0701 8.20703Z"
                    fill="#EBD04D"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M10.3275 20.2325C10.9348 20.0933 11.549 20.0227 12.1719 20.0421C12.7943 20.0616 13.4017 20.1692 13.9984 20.3445L20.6205 22.2949C20.9568 22.3927 21.2736 22.5598 21.5146 22.8125L25.6742 21.7981C26.3589 20.626 26.75 19.2791 26.75 17.8449C26.75 14.1854 24.1704 10.7362 20.6856 8.875C20.6565 8.89302 20.6264 8.90519 20.5933 8.91493C20.2406 9.01866 19.8441 9.09998 19.417 9.15647C19.0025 9.21052 18.5686 9.23925 18.125 9.23925C17.6814 9.23925 17.2465 9.21003 16.8316 9.15647C16.4059 9.09998 16.0094 9.01866 15.6567 8.91493C15.6236 8.90519 15.5921 8.89302 15.5629 8.875C12.0796 10.7357 9.5 14.1854 9.5 17.8449C9.5 18.7117 9.64188 19.5454 9.9062 20.3295L10.3275 20.2325ZM16.3228 18.311C16.5352 18.2228 16.7762 18.3236 16.8641 18.5345C16.9137 18.6518 16.97 18.758 17.0337 18.8559C17.2611 19.2026 17.5682 19.4052 17.8874 19.4924C18.2081 19.5781 18.539 19.5518 18.8086 19.4383C18.8733 19.4105 18.9355 19.3774 18.9933 19.3404C19.0472 19.3058 19.0939 19.2674 19.1337 19.226C19.2493 19.1057 19.3251 18.9552 19.346 18.7994C19.3664 18.6518 19.3363 18.4946 19.244 18.3533C19.2124 18.3051 19.175 18.2608 19.1322 18.218C18.97 18.0607 18.6284 17.9793 18.2644 17.8936C17.7217 17.7651 17.1435 17.6287 16.7067 17.1788C16.5512 17.0171 16.4365 16.8252 16.3666 16.6168C16.2728 16.3422 16.2563 16.0412 16.3185 15.7539C16.3831 15.4627 16.5279 15.1837 16.7577 14.9587C16.9258 14.796 17.1352 14.6631 17.3899 14.5764C17.4491 14.5555 17.5123 14.5379 17.5784 14.5214C17.6226 14.5117 17.6653 14.5019 17.7091 14.4936V13.7593C17.7091 13.5299 17.8952 13.3439 18.1235 13.3439C18.3519 13.3439 18.538 13.5304 18.538 13.7593V14.4756C18.692 14.4975 18.8436 14.535 18.9884 14.5886C19.4665 14.7654 19.8669 15.1077 20.0491 15.6448C20.0642 15.6906 20.0783 15.7373 20.0904 15.7885C20.1453 16.012 20.0093 16.2355 19.7872 16.291C19.5657 16.3451 19.3412 16.2097 19.2872 15.9872C19.2804 15.9623 19.2736 15.9375 19.2639 15.9112C19.1731 15.6395 18.9598 15.4627 18.7032 15.3687C18.5312 15.3039 18.3398 15.2747 18.1508 15.2777C18.141 15.2791 18.1313 15.2791 18.1231 15.2791H18.1177C18.0021 15.283 17.8864 15.2996 17.7761 15.3259C17.7363 15.3371 17.695 15.3478 17.6537 15.3619C17.5215 15.4077 17.4156 15.4739 17.334 15.5538C17.2266 15.6585 17.1576 15.7899 17.1275 15.9292C17.0973 16.0714 17.1041 16.219 17.1493 16.3504C17.1809 16.4459 17.2305 16.5311 17.2995 16.6003C17.5653 16.8749 18.0225 16.984 18.451 17.0848C18.9291 17.1978 19.3805 17.3044 19.7085 17.6243C19.7994 17.7125 19.8737 17.805 19.9359 17.899C20.1439 18.2165 20.2114 18.57 20.1648 18.9095C20.1205 19.2421 19.9651 19.5566 19.7255 19.8026C19.6415 19.8907 19.5477 19.9681 19.4461 20.0344C19.3485 20.0991 19.2411 20.1556 19.1264 20.2043C18.9432 20.2803 18.745 20.3329 18.5385 20.3562V21.0623C18.5385 21.2917 18.3524 21.4777 18.124 21.4777C17.8957 21.4777 17.7096 21.2912 17.7096 21.0623V20.3032C17.6969 20.3002 17.6848 20.2978 17.6736 20.2949C17.1707 20.158 16.6887 19.8449 16.3403 19.3107C16.2509 19.1739 16.1693 19.0224 16.0993 18.8525C16.0114 18.6411 16.112 18.3981 16.3228 18.311Z"
                    fill="#EBD04D"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M28.4152 22.6333C28.3875 22.5458 28.3355 22.4676 28.2553 22.4057C28.0292 22.2318 27.6062 22.1699 26.9473 22.3289L21.8696 23.5577C21.9012 23.736 21.8959 23.9182 21.8584 24.0931C21.8157 24.2849 21.733 24.47 21.6144 24.6357C21.4957 24.8 21.344 24.944 21.1607 25.059C21.0314 25.1383 20.8879 25.204 20.7309 25.2494C20.4207 25.3412 20.0584 25.3591 19.6529 25.2712C19.6529 25.2712 19.6529 25.2712 19.6514 25.2712L12.9624 23.8317C12.7392 23.7838 12.5972 23.5645 12.6454 23.3412C12.6935 23.1194 12.9143 22.9783 13.1374 23.0262L19.8275 24.4671C19.8304 24.4671 19.8343 24.4686 19.8372 24.4686C19.9116 24.485 19.9845 24.4946 20.0536 24.5C20.0604 24.5 20.0672 24.5014 20.0745 24.5014C20.339 24.5178 20.5583 24.4618 20.7221 24.3589C20.8116 24.3043 20.885 24.2356 20.9385 24.1588C20.9925 24.0863 21.028 24.0042 21.0474 23.9191C21.0776 23.7742 21.0557 23.6205 20.9701 23.4847L20.9618 23.4726C20.8544 23.3113 20.656 23.1687 20.3526 23.0793L13.7258 21.145C13.1705 20.9836 12.6381 20.8942 12.1076 20.8778C11.5742 20.8614 11.0364 20.9174 10.4714 21.0464L8.5625 21.4794V26.1627L14.4313 27.8559C15.1825 28.0724 15.9143 28.1584 16.6378 28.1134C17.3598 28.068 18.0756 27.8916 18.7933 27.5819L27.6723 23.7587C28.0885 23.5794 28.3447 23.2629 28.4167 22.9546C28.4454 22.8401 28.4439 22.729 28.4152 22.6333Z"
                    fill="#EBD04D"
                  />
                </svg>

                <span className="text-[#5E5E5E]">
                  Compensation:{" "}
                  <strong>
                    ${jobDetails?.compensation}/{jobDetails?.compensationTime}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        {!jobDetails?.isActive && !jobDetails?.isCompleted && (
          <div className="flex justify-between gap-4 mb-4">
            <button
              className="w-1/2 py-3 border border-primary text-primary rounded-md transition text-sm"
              onClick={() => route.push(`/post-job?id=${id}`)}
            >
              Continue Editing
            </button>
            <button
              className="w-1/2 py-3 bg-primary text-white rounded-md hover:bg-yellow-500 transition text-sm"
              onClick={() => {
                if (jobDetails?.isFree) {
                  jobFreeHandler();
                } else {
                  setIsOpen(true);
                }
              }}
            >
              {jobDetails?.isFree
                ? loadingFreePost
                  ? "Loading..."
                  : "Post First Free Job"
                : `$ ${
                    jobDetails?.charges?.standerdPrice +
                    jobDetails?.charges?.subCategoryCharge
                  }`}
            </button>
          </div>
        )}
        {jobDetails?.isActive && (
          <div className="flex justify-between gap-4 mt-8 mb-4">
            <button
              className="w-1/2 py-3 border border-primary text-primary rounded-md transition text-sm"
              onClick={() => route.push(`/post-job?id=${id}`)}
            >
              Continue Editing
            </button>
            <button
              className="w-1/2 py-3 bg-primary text-white rounded-md hover:bg-yellow-500 transition text-sm"
              onClick={() => {
                if (jobDetails?.isFree) {
                  route.push(`/listed-jobs`);
                } else {
                  setIsOpen(true);
                }
              }}
            >
              {jobDetails?.isFree ? "Done" : "Pay"}
            </button>
          </div>
        )}
      </div>
      {isOpen && (
        <Price
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          jobDetails={jobDetails}
          priceDeatils={priceDeatils}
        />
      )}
      {openCompleteModal && (
        <JobComplete
          isOpen={openCompleteModal}
          onClose={() => setOpenCompleteModal(false)}
          jobId={jobDetails?._id}
          job={true}
        />
      )}
    </div>
  );
};

export default JobPreview;
