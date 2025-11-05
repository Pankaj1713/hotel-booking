"use client";

import React, { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { toast } from "sonner";
import { FaPhoneAlt } from "react-icons/fa";
import { MdMailOutline } from "react-icons/md";

import locationImage from "@/app/assets/images/location.svg";
import { getUserDetailsApi } from "@/api/user/ApiService";
import { Skeleton } from "@/components/ui/skeleton";
import emptyImage from "@/app/assets/images/empty.svg";

const ProfileWithReviews = () => {
  const param = useParams();
  const id: any = param.slug;
  const [userData, setUserData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  const getJobDetails = async () => {
    setLoading(true);
    try {
      const response = await getUserDetailsApi(id);
      setUserData(response.data.data);
      setLoading(false);
    } catch (error) {
      setLoading(true);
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

  const handleDownload = () => {
    if (userData?.resume) {
      const link = document.createElement("a");
      link.href = userData?.resume;
      link.download = `${userData?.name}_resume.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      toast.error("No Resume Found");
    }
  };

  return (
    <div className="custom_Container mt-24 mb-12 min-h-[600px]">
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
        <div className="px-4">
          {/* Top Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-6">
            {/* Profile Info */}
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <img
                src={userData?.image ? userData?.image : "/image.png"}
                className="w-20 h-20 rounded-full object-cover"
                alt="profile"
              />
              <div>
                <h2 className="text-2xl font-bold">{userData?.name}</h2>
                <p className="text-gray-600 flex items-center gap-2 text-sm mt-1">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M9.00094 13.695L3.71085 16.6562L4.89235 10.7099L0.441406 6.59385L6.46169 5.88004L9.00094 0.375L11.5401 5.88004L17.5604 6.59385L13.1095 10.7099L14.291 16.6562L9.00094 13.695Z"
                      fill="#EBD04D"
                    />
                  </svg>
                  {userData?.averageRating == 0
                    ? "0.0 - No review yet"
                    : userData?.averageRating}
                </p>
                {userData?.address?.name && (
                  <p className="text-gray-600 flex items-center gap-2 text-sm mt-2">
                    <Image
                      src={locationImage}
                      alt={`location Image`}
                      width={20}
                      height={20}
                      priority
                    />
                    {userData?.address?.name}
                  </p>
                )}
              </div>
            </div>

            {/* Resume Button */}
            {userData?.resume && (
              <button
                className="bg-primary text-white font-medium px-4 py-2 rounded-md hover:bg-yellow-500 flex items-center gap-2 self-start md:self-auto"
                onClick={handleDownload}
              >
                <Download className="w-4 h-4" />
                Download Resume
              </button>
            )}
          </div>

          {/* Skills Categories */}
          <div className="flex flex-wrap items-center gap-4 mb-4">
            {userData?.skills?.category?.length > 0 &&
              userData?.skills?.category?.map((item: any, index: any) => (
                <p
                  key={index}
                  className="text-secondary text-sm font-semibold bg-gray-100 px-3 py-1 rounded"
                >
                  {item?.name}
                </p>
              ))}
          </div>

          {/* About Me */}
          {userData?.aboutMe && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">About me</h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {userData?.aboutMe}
              </p>
            </div>
          )}

          {/* Services + Contact */}
          <div className="flex flex-col md:flex-row justify-between gap-6 mt-8">
            {/* Services */}
            {userData?.skills?.subCategory?.length > 0 && (
              <div className="w-full md:w-1/2">
                <h3 className="text-lg font-semibold mb-2">Professional Attributes</h3>
                {userData?.skills?.subCategory?.map((item: any, index: any) => (
                  <p
                    key={index}
                    className="text-[#5E5E5E] text-sm leading-relaxed mb-1"
                  >
                    {item}
                  </p>
                ))}
              </div>
            )}

            {/* Contact */}
            <div className="w-full md:w-1/2">
              <h3 className="text-lg font-semibold mb-2">Contact</h3>
              <div className="flex items-center gap-3 text-secondary font-medium mb-2 text-sm">
                <FaPhoneAlt size={16} />
                {userData?.countryCode} {userData?.phoneNumber}
              </div>
              <div className="flex items-center gap-3 text-secondary font-medium text-sm">
                <MdMailOutline size={18} />
                {userData?.email}
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="flex flex-wrap items-center gap-6 mb-6 text-sm">
            <div className="flex items-center gap-1 font-medium text-secondary text-md">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.00094 13.695L3.71085 16.6562L4.89235 10.7099L0.441406 6.59385L6.46169 5.88004L9.00094 0.375L11.5401 5.88004L17.5604 6.59385L13.1095 10.7099L14.291 16.6562L9.00094 13.695Z"
                  fill="#EBD04D"
                />
              </svg>
              {userData?.averageRating} ({userData?.reviews?.length} reviews)
            </div>
          </div>

          {/* Reviews */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Reviews ({userData?.reviews?.length})
            </h3>
            <div className="space-y-4">
              {userData?.reviews?.length > 0 ? (
                userData?.reviews?.map((review: any, index: any) => (
                  <div
                    key={index}
                    className="border border-gray-200 rounded-lg p-4 shadow-sm"
                  >
                    <div className="flex justify-between mb-2">
                      <p className="font-semibold">{review.reviewer.name}</p>
                      <span className="text-sm text-gray-500">
                        {dateFormate(review.updatedAt)}
                      </span>
                    </div>
                    <div className="flex gap-1 text-primary mb-2">
                      {[...Array(review.rating)].map((_, i) => (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          key={i}
                        >
                          <path
                            d="M9.00094 13.695L3.71085 16.6562L4.89235 10.7099L0.441406 6.59385L6.46169 5.88004L9.00094 0.375L11.5401 5.88004L17.5604 6.59385L13.1095 10.7099L14.291 16.6562L9.00094 13.695Z"
                            fill="#EBD04D"
                          />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm text-gray-700">{review.comment}</p>
                  </div>
                ))
              ) : (
                <div className="w-full flex flex-col justify-center items-center gap-8 mt-8 h-[50vh] mx-auto ">
                  <Image
                    src={emptyImage}
                    alt="empty"
                    width={164}
                    height={160}
                  />
                  <h1 className="mx-auto text-3xl font-bold text-secondary">
                    No Reviews Found
                  </h1>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileWithReviews;
