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
  instantBooking: boolean;
}

const MyListingDetails = () => {
  const [activeListingOpen, setActiveListingOpen] = useState(false);
  const [instantBookingOpen, setInstantBookingOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("listingdetails");
  const [detailsData, setDetailsData] = useState<ListingDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const activeRef = useRef<HTMLDivElement>(null);
  const bookingRef = useRef<HTMLDivElement>(null);

  const { slug } = useParams<{ slug: string }>();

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
      setLoading(true);
      try {
        const res = await getAPI(
          `${APIS.GET_MY_PROPERTIES}?propertyId=${slug}`
        );
        setDetailsData(res?.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    getPropertyDetail();
  }, [slug]);

  const handleToggleAction = async (
    type: "STATUS" | "BOOKING",
    value: string
  ) => {
    const toastId = toast.loading(
      type === "STATUS" ? "Updating status..." : "Updating booking settings..."
    );

    try {
      const endpoint =
        type === "STATUS"
          ? APIS.UPDATE_PROPERTY_STATUS
          : APIS.ACTION_ON_BOOKING;

      const payload =
        type === "STATUS"
          ? { propertyId: slug, status: value }
          : { bookingId: slug, status: value };

      const response = await putAPI(endpoint, payload);

      if (response?.statusCode === 200) {
        setDetailsData((prev) => {
          if (!prev) return null;
          return {
            ...prev,
            isActive: type === "STATUS" ? value === "active" : prev.isActive,
            instantBooking:
              type === "BOOKING" ? value === "accepted" : prev.instantBooking,
          };
        });

        toast.success("Updated successfully", { id: toastId });
      } else {
        toast.dismiss(toastId);
      }
    } catch (error) {
      console.error(error);
      toast.dismiss(toastId);
    }
  };

  return (
    <div className="container mx-auto mt-6 mb-16">
      <div className="flex flex-col xl:flex-row gap-8 justify-between items-start xl:items-center mb-6">
        <h5 className="text-[24px] font-semibold flex-1">
          {detailsData?.title || "N/A"} ( #{detailsData?._id?.slice(-6)})
        </h5>

        <div className="flex flex-wrap gap-7 items-start sm:items-center">
          {/* --- ACTIVE LISTING DROPDOWN --- */}
          <div className="relative" ref={activeRef}>
            <button
              onClick={() => setActiveListingOpen(!activeListingOpen)}
              className="flex items-center gap-2 bg-white py-2 rounded-md text-sm font-medium underline"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  detailsData?.isActive ? "bg-[#038136]" : "bg-[#D60012]"
                }`}
              ></span>
              {detailsData?.isActive ? "Active Listing" : "Inactive Listing"}
              <ChevronDown className="w-4 h-4" />
            </button>

            {activeListingOpen && (
              <div className="absolute top-12 right-0 w-auto xl:w-80 bg-white shadow-[4px_0px_24px_0px_rgba(0,0,0,0.12)] rounded-2xl px-4.5 py-2 z-20">
                <div
                  onClick={() => {
                    handleToggleAction("STATUS", "active");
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
                    handleToggleAction("STATUS", "inactive");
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

          {/* --- INSTANT BOOKING DROPDOWN --- */}
          <div className="relative" ref={bookingRef}>
            <button
              onClick={() => setInstantBookingOpen(!instantBookingOpen)}
              className="flex items-center gap-2 bg-white py-2 rounded-md text-sm font-medium underline"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  detailsData?.instantBooking ? "bg-[#038136]" : "bg-[#D60012]"
                }`}
              ></span>
              {detailsData?.instantBooking
                ? "Instant Booking On"
                : "Instant Booking Off"}
              <ChevronDown className="w-4 h-4" />
            </button>

            {instantBookingOpen && (
              <div className="absolute top-12 right-0 w-auto xl:w-80 bg-white shadow-[4px_0px_24px_0px_rgba(0,0,0,0.12)] rounded-2xl px-4.5 py-2 z-20">
                <div
                  onClick={() => {
                    // Send "accepted" string
                    handleToggleAction("BOOKING", "accepted");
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
                  {detailsData?.instantBooking && (
                    <Check className="w-4.5 h-4.5" />
                  )}
                </div>

                <div
                  onClick={() => {
                    // Send "rejected" string
                    handleToggleAction("BOOKING", "rejected");
                    setInstantBookingOpen(false);
                  }}
                  className="flex items-center justify-between py-4 hover:text-[#073A56] cursor-pointer border-t-1 border-color-2"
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
                  {!detailsData?.instantBooking && (
                    <Check className="w-4.5 h-4.5" />
                  )}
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
          {[
            "listingdetails",
            "pricingavailability",
            "policiesrules",
            "shorts",
            "reviewsratings",
          ].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 xl:px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full capitalize ${
                activeTab === tab
                  ? "text-white bg-[#073A56]"
                  : "light-text-color hover:text-gray-700"
              }`}
            >
              {tab === "listingdetails"
                ? "Listing Details"
                : tab === "pricingavailability"
                ? "Pricing & Availability"
                : tab === "policiesrules"
                ? "Policies & Rules"
                : tab === "reviewsratings"
                ? "Reviews Ratings"
                : "Shorts"}
            </button>
          ))}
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
