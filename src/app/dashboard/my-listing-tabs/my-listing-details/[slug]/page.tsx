"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
import ListingDetailsTab from "@/app/dashboard/my-listing-tabs/listing-details-tab/page";
import PriceAvailabilityTab from "@/app/dashboard/my-listing-tabs/price-availability-tab/page";
import PoliciesRulesTab from "@/app/dashboard/my-listing-tabs/policies-rules-tab/page";
import ShortsTab from "@/app/dashboard/my-listing-tabs/shorts-tab/page";
import ReviewsTab from "@/app/dashboard/my-listing-tabs/reviews-tab/page";
import { useParams } from "next/navigation";
import { getAPI, putAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import ListingDetailsSkeleton from "../ListingDetailsSkeleton";
import { toast } from "sonner";

interface ListingDetails {
  _id: string;
  title: string;
  description: string;
  placeCategory: string;
  placeType: string;
  adminStatus: string;
  basePrice: number;
  serialId: string;
  updatedAt: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    country?: string;
  };
  photos?: { url: string; type: string }[];
  user?: {
    name: string;
    email: string;
  };
  isActive: boolean;
}

const MyListingDetails = () => {
  const [activeListingOpen, setActiveListingOpen] = useState(false);
  const [instantBookingOpen, setInstantBookingOpen] = useState(false);
  const [instantBooking, setInstantBooking] = useState(false);
  const [activeTab, setActiveTab] = useState("listingdetails");
  const [detailsData, setDetailsData] = useState<ListingDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const activeRef = useRef<HTMLDivElement>(null);
  const bookingRef = useRef<HTMLDivElement>(null);

  const { slug } = useParams<{ slug: string }>();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        activeRef.current &&
        !activeRef.current.contains(e.target as Node) &&
        bookingRef.current &&
        !bookingRef.current.contains(e.target as Node)
      ) {
        setActiveListingOpen(false);
        setInstantBookingOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const getPropertyDetail = async () => {
      setLoading(true); // Start loading
      try {
        const res = await getAPI(
          `${APIS.GET_MY_PROPERTIES}?propertyId=${slug}`
        );
        setDetailsData(res?.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false); // 2. Stop loading
      }
    };
    getPropertyDetail();
  }, [slug]);

  const handleUpdateStatus = async (newStatus: "active" | "inactive") => {
    const loadingToast = toast.loading("Updating status...");

    try {
      const payload = {
        propertyId: slug,
        status: newStatus,
      };

      const response = await putAPI(APIS.UPDATE_PROPERTY_STATUS, payload);

      if (response) {
        setDetailsData((prev) =>
          prev
            ? {
                ...prev,
                isActive: newStatus === "active",
              }
            : prev
        );

        toast.success(`Property marked as ${newStatus}`, { id: loadingToast });
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto mt-6 mb-16">
      <div className="flex flex-col xl:flex-row gap-8 justify-between items-start xl:items-center mb-6">
        <h5 className="text-[24px] font-semibold flex-1">
          {detailsData?.title || "N/A"} ( #{detailsData?._id?.slice(-6)})
        </h5>

        <div className="flex flex-wrap gap-7 items-start sm:items-center">
          {/* Active Listing Dropdown */}
          <div className="relative" ref={activeRef}>
            <button
              onClick={() => setActiveListingOpen(!activeListingOpen)}
              className="flex items-center gap-2 bg-white py-2 rounded-md  text-sm font-medium underline"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full  ${
                  detailsData?.isActive ? "bg-[#038136] " : "bg-[#D60012]"
                }`}
              ></span>
              {detailsData?.isActive ? "Active Listing" : "Inactive Listing"}
              <ChevronDown className="w-4 h-4 " />
            </button>

            {activeListingOpen && (
              <div className="absolute top-12 right-0 w-auto xl:w-80 bg-white shadow-[4px_0px_24px_0px_rgba(0,0,0,0.12)] rounded-2xl px-4.5 py-2 z-20">
                <div
                  onClick={() => {
                    handleUpdateStatus("active");
                    setActiveListingOpen(false);
                  }}
                  className="flex items-center justify-between py-4 hover:text-[#073A56] cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#038136]"></span>
                    <span>Mark as Active</span>
                  </div>
                  {detailsData?.isActive && <Check className="w-4.5 h-4.5" />}
                </div>

                <div
                  onClick={() => {
                    handleUpdateStatus("inactive");
                    setActiveListingOpen(false);
                  }}
                  className="flex items-center justify-between py-4 hover:text-[#073A56] cursor-pointer border-t-1 border-color-2"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#D60012]"></span>
                    <span>Mark as Inactive</span>
                  </div>
                  {!detailsData?.isActive && <Check className="w-4.5 h-4.5" />}
                </div>
              </div>
            )}
          </div>

          {/* Instant Booking Dropdown */}
          <div className="relative" ref={bookingRef}>
            <button
              onClick={() => setInstantBookingOpen(!instantBookingOpen)}
              className="flex items-center gap-2 bg-white py-2 rounded-md text-sm font-medium underline"
            >
              {instantBooking ? (
                <Image
                  src="/spark-black-icon.svg"
                  alt="Icon"
                  width={11}
                  height={18}
                />
              ) : (
                <Image
                  src="/spark-black-icon2.svg"
                  alt="Icon"
                  width={11}
                  height={18}
                />
              )}
              {instantBooking ? "Instant Booking On" : "Instant Booking Off"}
              <ChevronDown className="w-4 h-4" />
            </button>

            {instantBookingOpen && (
              <div
                className={`absolute top-12 right-0 w-auto xl:w-80 bg-white shadow-[4px_0px_24px_0px_rgba(0,0,0,0.12)] rounded-2xl px-4.5 py-2 z-20 transform transition-all duration-200 ease-out opacity-100 scale-100 animate-fadeIn`}
              >
                <div
                  onClick={() => {
                    setInstantBooking(true);
                    setInstantBookingOpen(false);
                  }}
                  className="flex items-center justify-between py-4 hover:text-[#073A56] cursor-pointer"
                >
                  <div className="flex items-center gap-2">
                    <Image
                      src="/spark-black-icon.svg"
                      alt="Icon"
                      width={11}
                      height={18}
                    />
                    <span>Instant Booking On</span>
                  </div>
                  {instantBooking && <Check className="w-4.5 h-4.5" />}
                </div>
                <div
                  onClick={() => {
                    setInstantBooking(false);
                    setInstantBookingOpen(false);
                  }}
                  className="flex items-center justify-between py-4 hover:text-[#073A56]  cursor-pointer border-t-1 border-color-2"
                >
                  <div className="flex items-center gap-2">
                    <Image
                      src="/spark-black-icon2.svg"
                      alt="Icon"
                      width={12}
                      height={18}
                    />
                    <span>Instant Booking Off</span>
                  </div>
                  {!instantBooking && <Check className="w-4.5 h-4.5" />}
                </div>
              </div>
            )}
          </div>

          <div className="w-full sm:w-auto">
            <Link
              className="outline-btn w-full sm:w-auto"
              href="/dashboard/my-listing"
            >
              Preview Listing
            </Link>
          </div>
        </div>
      </div>

      <div>
        {/* Tabs Header */}
        <div className="flex flex-wrap justify-start xl:flex-row gap-3">
          <button
            onClick={() => setActiveTab("listingdetails")}
            className={`px-4 xl:px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${
              activeTab === "listingdetails"
                ? "text-white bg-[#073A56]"
                : "light-text-color hover:text-gray-700"
            }`}
          >
            Listing Details
          </button>
          <button
            onClick={() => setActiveTab("pricingavailability")}
            className={`px-4 xl:px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${
              activeTab === "pricingavailability"
                ? "text-white bg-[#073A56]"
                : "light-text-color hover:text-gray-700"
            }`}
          >
            Pricing & Availability
          </button>
          <button
            onClick={() => setActiveTab("policiesrules")}
            className={`px-4 xl:px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${
              activeTab === "policiesrules"
                ? "text-white bg-[#073A56]"
                : "light-text-color hover:text-gray-700"
            }`}
          >
            Policies & Rules
          </button>
          <button
            onClick={() => setActiveTab("shorts")}
            className={`px-4 xl:px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${
              activeTab === "shorts"
                ? "text-white bg-[#073A56]"
                : "light-text-color hover:text-gray-700"
            }`}
          >
            Shorts
          </button>

          <button
            onClick={() => setActiveTab("reviewsratings")}
            className={`px-4 xl:px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${
              activeTab === "reviewsratings"
                ? "text-white bg-[#073A56]"
                : "light-text-color hover:text-gray-700"
            }`}
          >
            Reviews Ratings
          </button>
        </div>

        {/* Tabs Content */}
        <div className="mt-6">
          {loading && <ListingDetailsSkeleton />}

          {!loading && activeTab === "listingdetails" && (
            <ListingDetailsTab id={slug} detailsData={detailsData} />
          )}

          {activeTab === "pricingavailability" && (
            <PriceAvailabilityTab id={slug} price={detailsData?.basePrice} />
          )}

          {activeTab === "policiesrules" && (
            <PoliciesRulesTab id={slug} detailsData={detailsData} />
          )}

          {activeTab === "shorts" && (
            <ShortsTab id={slug} title={detailsData?.title} />
          )}

          {activeTab === "reviewsratings" && <ReviewsTab id={slug} />}
        </div>
      </div>
    </div>
  );
};

export default MyListingDetails;
