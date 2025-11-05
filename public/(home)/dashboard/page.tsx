"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Link from "next/link";
import { RootState, useAppDispatch, useAppSelector } from "@/store/store";
import { getDashBoardDataApi } from "@/api/user/ApiService";
import { setStanderdPrice } from "@/store/slice/profileDetails";

const page = () => {
  const route = useRouter();
  const dispatch = useAppDispatch();
  const {
    standerdJobPrice,
    standerdServicePrice,
    jobsAppliedCount,
    totalApplications,
    totalJobs,
    totalServices,
    totalServiceRequestsReceived,
    serviceRequestedByMeCount,
  } = useAppSelector((state: RootState) => state.profile);

  const getDashBoardData = async () => {
    const res = await getDashBoardDataApi();
    dispatch(setStanderdPrice(res.data.data));
  };

  useEffect(() => {
    getDashBoardData();
  }, []);

  return (
    <div className="custom_Container mt-24 md:mt-32 w-full mb-32">
      <h1 className="text-secondary text-center mx-auto text-2xl max-w-2xl mb-12 font-bold">
        {" "}
        Welcome to your BzyBe dashboard! Here’s where you can easily track all
        your job and service activity in one place:{" "}
      </h1>
      <Tabs defaultValue="SignUp" className="w-full mt-4">
        <TabsList className="">
          <TabsTrigger
            value="SignUp"
            onClick={() => {
              route.push("/post-job");
            }}
          >
            Post a Job (${standerdJobPrice})
          </TabsTrigger>
          <TabsTrigger
            value="Login"
            onClick={() => {
              route.push("/post-service");
            }}
          >
            Offer a Service (${standerdServicePrice})
          </TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto px-4 mt-16">
        <Link href="/listed-jobs">
          <div className="border rounded-lg lg:p-12 md:p-6 sm:p-6 p-6 flex items-center gap-4 cursor-pointer hover:shadow-lg transition">
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15.9149 54C15.3561 54 14.8012 53.8288 14.3277 53.4925C13.4456 52.8646 13.0335 51.7855 13.2736 50.7441L16.5546 36.55L5.42761 26.9665C4.60971 26.2653 4.29725 25.1548 4.63305 24.1386C4.96886 23.1244 5.88248 22.4063 6.9642 22.3081L21.6865 20.9955L27.5072 7.61763C27.9364 6.63475 28.9138 6 29.9998 6C31.0858 6 32.0633 6.63475 32.4925 7.61534L38.3131 20.9955L53.0331 22.3081C54.1172 22.4041 55.0308 23.1244 55.3666 24.1386C55.7024 25.1528 55.3919 26.2653 54.574 26.9665L43.447 36.5481L46.728 50.7418C46.9685 51.7855 46.556 52.8646 45.6743 53.4906C44.7945 54.1166 43.6214 54.1647 42.6949 53.6179L29.9998 46.1671L17.3048 53.6221C16.8756 53.8724 16.3974 54 15.9149 54ZM29.9998 42.9575C30.4823 42.9575 30.9601 43.0847 31.3897 43.335L43.3708 50.3727L40.2742 36.9757C40.0532 36.0223 40.3828 35.0268 41.133 34.3817L51.6393 25.3325L37.7392 24.0928C36.7384 24.003 35.8777 23.385 35.4867 22.4793L29.9998 9.85472L24.5064 22.4813C24.1196 23.3808 23.2589 23.9988 22.2605 24.0886L8.35838 25.3282L18.8643 34.3775C19.6169 35.0245 19.946 36.0181 19.7231 36.9738L16.6289 50.3704L28.6099 43.335C29.0391 43.0847 29.5173 42.9575 29.9998 42.9575ZM21.5741 21.2542C21.5741 21.2542 21.5741 21.2565 21.5717 21.2584L21.5741 21.2542ZM38.4213 21.2481L38.4236 21.2523C38.4236 21.25 38.4236 21.25 38.4213 21.2481Z"
                fill="#EBD04D"
              />
            </svg>

            <div>
              <div className="font-semibold text-lg text-[#1D1E1C]">
                My Job Posts
              </div>
              <p className="text-secondary">
                View and manage the jobs you've posted.
              </p>
              <div className="text-xl text-[#5E5E5E]">{totalJobs}</div>
            </div>
          </div>
        </Link>

        <Link href="/listed-services">
          <div className="border rounded-lg lg:p-12 md:p-6 sm:p-6 p-6 flex items-center gap-4 cursor-pointer hover:shadow-lg transition">
            <svg
              width="61"
              height="60"
              viewBox="0 0 61 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g clipPath="url(#clip0_822_179)">
                <path
                  d="M60.5 18.1348C60.5 15.227 58.1343 12.8613 55.2266 12.8613H45.8516V9.07887C45.8516 6.02742 43.3691 3.54492 40.3177 3.54492H20.6824C17.6309 3.54492 15.1484 6.02742 15.1484 9.07887V12.8613H5.77344C2.86566 12.8613 0.5 15.227 0.5 18.1348V26.4547C0.5 28.0051 1.00484 29.9386 2.84375 31.8352V51.1816C2.84375 54.0894 5.20941 56.4551 8.11719 56.4551H52.8828C55.7906 56.4551 58.1562 54.0894 58.1562 51.1816V31.8352C59.9943 29.9396 60.5 28.0068 60.5 26.4547V18.1348ZM18.6641 9.07887C18.6641 7.96594 19.5695 7.06055 20.6824 7.06055H40.3179C41.4307 7.06055 42.3361 7.96594 42.3361 9.07887V12.8613H18.6641V9.07887ZM4.01562 18.1348C4.01562 17.1655 4.80418 16.377 5.77344 16.377H55.2266C56.1958 16.377 56.9844 17.1655 56.9844 18.1348V26.4547C56.9844 30.7799 48.6866 34.3095 36.5938 35.2342V33.6035C36.5938 32.6327 35.8067 31.8457 34.8359 31.8457H26.1641C25.1933 31.8457 24.4062 32.6327 24.4062 33.6035V35.2336C12.3243 34.3077 4.01562 30.7689 4.01562 26.4547V18.1348ZM33.0781 35.3613V37.6465C33.0781 38.9065 32.053 39.9316 30.793 39.9316H30.207C28.947 39.9316 27.9219 38.9065 27.9219 37.6465V35.3613H33.0781ZM52.8828 52.9395H8.11719C7.14793 52.9395 6.35938 52.1509 6.35938 51.1816V34.415C11.5934 37.0971 17.094 38.1313 24.5159 38.7671C25.0396 41.4311 27.392 43.4473 30.207 43.4473H30.793C33.6083 43.4473 35.9607 41.4308 36.4842 38.7667C42.6151 38.3227 48.1497 37.1973 52.1909 35.5621C53.0997 35.1943 53.9127 34.8102 54.6406 34.4147V51.1816C54.6406 52.1509 53.8521 52.9395 52.8828 52.9395Z"
                  fill="#EBD04D"
                />
              </g>
              <defs>
                <clipPath id="clip0_822_179">
                  <rect
                    width="60"
                    height="60"
                    fill="white"
                    transform="translate(0.5)"
                  />
                </clipPath>
              </defs>
            </svg>

            <div>
              <div className="font-semibold text-lg text-[#1D1E1C]">
                My Service Listings
              </div>
              <p className="text-secondary">
                Manage the services you’re offering on BzyBe.{" "}
              </p>
              <div className="text-xl text-[#5E5E5E]">{totalServices}</div>
            </div>
          </div>
        </Link>

        <Link href="/job-applied">
          <div className="border rounded-lg lg:p-12 md:p-6 sm:p-6 p-6 flex items-center gap-4 cursor-pointer hover:shadow-lg transition">
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M49.8608 14.7094L40.2906 5.13915C38.9917 3.84032 37.2656 3.125 35.4297 3.125H15C11.2085 3.125 8.125 6.2085 8.125 10V50C8.125 53.7915 11.2085 56.875 15 56.875H45C48.7915 56.875 51.875 53.7915 51.875 50V19.5715C51.875 17.7344 51.1597 16.0083 49.8608 14.7094ZM36.875 7.28102C37.1466 7.42523 37.4202 7.5711 37.6392 7.79052L47.2094 17.3608C47.4321 17.5835 47.5776 17.8549 47.7215 18.125H40C38.2764 18.125 36.875 16.7236 36.875 15L36.875 7.28102ZM48.125 50C48.125 51.7236 46.7236 53.125 45 53.125H15C13.2764 53.125 11.875 51.7236 11.875 50V9.99998C11.875 8.27635 13.2764 6.87497 15 6.87497H33.125V15C33.125 18.7915 36.2085 21.875 40 21.875H48.125V50ZM38.8257 31.1743C39.5581 31.9068 39.5581 33.0933 38.8257 33.8257L28.8257 43.8257C28.4595 44.1919 27.9809 44.375 27.5 44.375C27.0191 44.375 26.5405 44.1919 26.1743 43.8257L21.1743 38.8257C20.4419 38.0933 20.4419 36.9067 21.1743 36.1743C21.9068 35.4419 23.0933 35.4419 23.8257 36.1743L27.5 39.8487L36.1744 31.1743C36.9068 30.4419 38.0932 30.4419 38.8257 31.1743Z"
                fill="#EBD04D"
              />
            </svg>

            <div>
              <div className="font-semibold text-lg text-[#1D1E1C]">
                Jobs I Applied For
              </div>
              <p className="text-secondary">
                See the jobs you’ve submitted applications to.{" "}
              </p>
              <div className="text-xl text-[#5E5E5E]">{jobsAppliedCount}</div>
            </div>
          </div>
        </Link>

        <Link href="/service-request">
          <div className="border rounded-lg lg:p-12 md:p-6 sm:p-6 p-6 flex items-center gap-4 cursor-pointer hover:shadow-lg transition">
            <svg
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M49.8608 14.7094L40.2906 5.13915C38.9917 3.84032 37.2656 3.125 35.4297 3.125H15C11.2085 3.125 8.125 6.2085 8.125 10V50C8.125 53.7915 11.2085 56.875 15 56.875H45C48.7915 56.875 51.875 53.7915 51.875 50V19.5715C51.875 17.7344 51.1597 16.0083 49.8608 14.7094ZM36.875 7.28102C37.1466 7.42523 37.4202 7.5711 37.6392 7.79052L47.2094 17.3608C47.4321 17.5835 47.5776 17.8549 47.7215 18.125H40C38.2764 18.125 36.875 16.7236 36.875 15L36.875 7.28102ZM48.125 50C48.125 51.7236 46.7236 53.125 45 53.125H15C13.2764 53.125 11.875 51.7236 11.875 50V9.99998C11.875 8.27635 13.2764 6.87497 15 6.87497H33.125V15C33.125 18.7915 36.2085 21.875 40 21.875H48.125V50ZM38.8257 31.1743C39.5581 31.9068 39.5581 33.0933 38.8257 33.8257L28.8257 43.8257C28.4595 44.1919 27.9809 44.375 27.5 44.375C27.0191 44.375 26.5405 44.1919 26.1743 43.8257L21.1743 38.8257C20.4419 38.0933 20.4419 36.9067 21.1743 36.1743C21.9068 35.4419 23.0933 35.4419 23.8257 36.1743L27.5 39.8487L36.1744 31.1743C36.9068 30.4419 38.0932 30.4419 38.8257 31.1743Z"
                fill="#EBD04D"
              />
            </svg>

            <div>
              <div className="font-semibold text-lg text-[#1D1E1C]">
                Services I Reached Out To
              </div>
              <p className="text-secondary">
                Track services you've contacted or requested.{" "}
              </p>
              <div className="text-xl text-[#5E5E5E]">
                {serviceRequestedByMeCount}
              </div>
            </div>
          </div>
        </Link>

        <Link href="/job-applications">
          <div className="border rounded-lg lg:p-12 md:p-6 sm:p-6 p-6 flex items-center gap-4 cursor-pointer hover:shadow-lg transition">
            <svg
              width="61"
              height="60"
              viewBox="0 0 61 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M36.7917 2.34441L36.7779 2.33101C36.5255 2.07069 36.1773 1.92504 35.814 1.92923C35.7692 1.92714 35.724 1.93132 35.6801 1.94304H15.1137C11.4169 1.94388 8.42068 4.94052 8.41901 8.63777V51.4839C8.42068 55.1807 11.4169 58.1774 15.1137 58.1786H44.9324C48.6292 58.1774 51.6259 55.1807 51.6271 51.4839V17.7152C51.6246 17.3607 51.4857 17.0204 51.2388 16.7651L36.7917 2.34441ZM37.1529 6.49534L47.0878 16.4035H41.1699C38.9542 16.3968 37.1591 14.6022 37.1529 12.3869V6.49534ZM44.9458 55.4875H15.1137C12.8981 55.4812 11.1038 53.6862 11.0967 51.4705V8.62396C11.1038 6.40871 12.8981 4.61365 15.1137 4.60737H34.4751V12.3869C34.4764 16.0833 37.473 19.08 41.1699 19.0817H48.9494V51.4705C48.9536 53.6853 47.1606 55.4846 44.9458 55.4875Z"
                fill="#EBD04D"
              />
              <path
                d="M17.0017 27.771H31.476C32.2151 27.771 32.8153 27.1717 32.8153 26.4321C32.8153 25.6926 32.2151 25.0933 31.476 25.0933H17.0017C16.2622 25.0933 15.6628 25.6926 15.6628 26.4321C15.6628 27.1717 16.2622 27.771 17.0017 27.771Z"
                fill="#EBD04D"
              />
              <path
                d="M43.0578 35.2153H17.0017C16.2622 35.2153 15.6628 35.8147 15.6628 36.5542C15.6628 37.2933 16.2622 37.8931 17.0017 37.8931H43.0578C43.797 37.8931 44.3971 37.2933 44.3971 36.5542C44.3971 35.8147 43.797 35.2153 43.0578 35.2153Z"
                fill="#EBD04D"
              />
              <path
                d="M43.0578 45.3516H17.0017C16.2622 45.3516 15.6628 45.9509 15.6628 46.6904C15.6628 47.43 16.2622 48.0293 17.0017 48.0293H43.0578C43.797 48.0293 44.3971 47.43 44.3971 46.6904C44.3971 45.9509 43.797 45.3516 43.0578 45.3516Z"
                fill="#EBD04D"
              />
            </svg>

            <div>
              <div className="font-semibold text-lg text-[#1D1E1C]">
                Applicants for My Jobs
              </div>
              <p className="text-secondary">
                Check who’s applied to your job listings.
              </p>
              <div className="text-xl text-[#5E5E5E]">{totalApplications}</div>
            </div>
          </div>
        </Link>

        <Link href="/service-applications">
          <div className="border rounded-lg lg:p-12 md:p-6 sm:p-6 p-6 flex items-center gap-4 cursor-pointer hover:shadow-lg transition">
            <svg
              width="61"
              height="60"
              viewBox="0 0 61 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M36.7917 2.34441L36.7779 2.33101C36.5255 2.07069 36.1773 1.92504 35.814 1.92923C35.7692 1.92714 35.724 1.93132 35.6801 1.94304H15.1137C11.4169 1.94388 8.42068 4.94052 8.41901 8.63777V51.4839C8.42068 55.1807 11.4169 58.1774 15.1137 58.1786H44.9324C48.6292 58.1774 51.6259 55.1807 51.6271 51.4839V17.7152C51.6246 17.3607 51.4857 17.0204 51.2388 16.7651L36.7917 2.34441ZM37.1529 6.49534L47.0878 16.4035H41.1699C38.9542 16.3968 37.1591 14.6022 37.1529 12.3869V6.49534ZM44.9458 55.4875H15.1137C12.8981 55.4812 11.1038 53.6862 11.0967 51.4705V8.62396C11.1038 6.40871 12.8981 4.61365 15.1137 4.60737H34.4751V12.3869C34.4764 16.0833 37.473 19.08 41.1699 19.0817H48.9494V51.4705C48.9536 53.6853 47.1606 55.4846 44.9458 55.4875Z"
                fill="#EBD04D"
              />
              <path
                d="M17.0017 27.771H31.476C32.2151 27.771 32.8153 27.1717 32.8153 26.4321C32.8153 25.6926 32.2151 25.0933 31.476 25.0933H17.0017C16.2622 25.0933 15.6628 25.6926 15.6628 26.4321C15.6628 27.1717 16.2622 27.771 17.0017 27.771Z"
                fill="#EBD04D"
              />
              <path
                d="M43.0578 35.2153H17.0017C16.2622 35.2153 15.6628 35.8147 15.6628 36.5542C15.6628 37.2933 16.2622 37.8931 17.0017 37.8931H43.0578C43.797 37.8931 44.3971 37.2933 44.3971 36.5542C44.3971 35.8147 43.797 35.2153 43.0578 35.2153Z"
                fill="#EBD04D"
              />
              <path
                d="M43.0578 45.3516H17.0017C16.2622 45.3516 15.6628 45.9509 15.6628 46.6904C15.6628 47.43 16.2622 48.0293 17.0017 48.0293H43.0578C43.797 48.0293 44.3971 47.43 44.3971 46.6904C44.3971 45.9509 43.797 45.3516 43.0578 45.3516Z"
                fill="#EBD04D"
              />
            </svg>

            <div>
              <div className="font-semibold text-lg text-[#1D1E1C]">
                Interested in My Services
              </div>
              <p className="text-secondary">
                See who reached out about your service listing.{" "}
              </p>
              <div className="text-xl text-[#5E5E5E]">
                {totalServiceRequestsReceived}
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default page;
