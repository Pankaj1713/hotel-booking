"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { MdHomeWork } from "react-icons/md";
import Pagination from "@/components/ui/Pagination/Pagination";
import { APIS } from "@/api/endPoints";
import { getCookie } from "cookies-next";
import { BASE_URL } from "@/api/client";
import { getAPI } from "@/api/services";

// --- TYPES ---
interface ListingItem {
  _id: string;
  title: string;
  placeType: string;
  adminStatus: string;
  updatedAt: string;
  photos?: { url: string }[];
  address?: { city?: string };
}

// --- CONFIG ---
const TAB_MAPPING: Record<string, string> = {
  all: "",
  active: "active",
  inactive: "inActive",
  drafts: "draft",
};

const MyListing = () => {
  const limit = 10;

  const [listings, setListings] = useState<ListingItem[]>([]);
  const [activeTab, setActiveTab] = useState("all");
  const [currentPage, setCurrentPage] = useState(0);
  const [totalItems, setTotalItems] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const totalPages = Math.ceil(totalItems / limit);

  const fetchData = useCallback(
    async (tabKey: string, page: number) => {
      setIsLoading(true);
      try {
        const apiFilter = TAB_MAPPING[tabKey];
        const url = `${BASE_URL}${APIS.GET_MY_LISTING}?page=${page}&limit=${limit}&filter=${apiFilter}`;
        const res = await getAPI(url);

        if (res?.data) {
          setListings(res.data.activities || []);
          setTotalItems(res.data.total || 0);
        }
      } catch (error) {
        console.error("Client Fetch Error:", error);
      } finally {
        setIsLoading(false);
      }
    },
    [limit]
  );

  // Initial Fetch on Mount
  useEffect(() => {
    fetchData("all", 0);
  }, [fetchData]);

  // --- HANDLERS ---
  const handleTabChange = (tabKey: string) => {
    setActiveTab(tabKey);
    setCurrentPage(0);
    fetchData(tabKey, 0);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    fetchData(activeTab, newPage);
  };

  return (
    <div className="container mx-auto mt-6 mb-16 px-4">
      <h5 className="text-[24px] font-semibold mb-6">My Listing</h5>

      {/* Tabs Navigation */}
      <div className="overflow-x-auto no-scrollbar border border-color rounded-full mb-6">
        <div className="flex justify-center min-w-[650px]">
          {Object.keys(TAB_MAPPING).map((tab) => (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`px-6 py-3 font-medium flex-1 rounded-full transition-all capitalize ${
                activeTab === tab
                  ? "text-white bg-[#073A56]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab === "inactive" ? "In Active" : tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <div className="border-color-2 border rounded-[9px] overflow-hidden">
          {/* Loading Overlay */}
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/60 z-10 backdrop-blur-[1px]">
              <div className="w-10 h-10 border-4 border-[#073A56] border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          <div className="overflow-x-auto w-full no-scrollbar">
            <table className="w-full min-w-[1200px]">
              <thead>
                <tr className="bg-[#F8F3F3]">
                  <th className="w-[30px] rounded-tl-[9px]"></th>
                  <th className="py-3 text-start font-medium text-sm">
                    SR. NO.
                  </th>
                  <th className="py-3 text-start font-medium text-sm">
                    LISTING NAME
                  </th>
                  <th className="py-3 text-start font-medium text-sm">
                    LISTING ID
                  </th>
                  <th className="py-3 text-start font-medium text-sm">TYPE</th>
                  <th className="py-3 text-start font-medium text-sm">
                    LOCATION
                  </th>
                  <th className="py-3 text-start font-medium text-sm">
                    LAST MODIFIED
                  </th>
                  <th className="py-3 text-start font-medium text-sm">
                    STATUS
                  </th>
                  <th className="py-3 w-13 text-start font-medium text-sm">
                    ACTION
                  </th>
                  <th className="w-[30px] rounded-tr-[9px]"></th>
                </tr>
              </thead>
              <tbody>
                {!isLoading && listings.length === 0 ? (
                  <tr>
                    <td colSpan={10} className="py-20 text-center">
                      <div className="flex flex-col items-center">
                        <MdHomeWork className="text-gray-400 mb-4" size={48} />
                        <h3 className="text-[20px] font-semibold text-gray-700">
                          No Listings Found
                        </h3>
                      </div>
                    </td>
                  </tr>
                ) : (
                  listings.map((item, index) => (
                    <tr
                      key={item._id}
                      className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50"
                    >
                      <td className="w-[30px]"></td>
                      <td className="text-sm py-3 text-[#073A56]">
                        {String(currentPage * limit + index + 1).padStart(
                          2,
                          "0"
                        )}
                        .
                      </td>
                      <td className="text-sm py-3">
                        <div className="flex items-center gap-2">
                          <img
                            src={item.photos?.[0]?.url || "/product.png"}
                            alt=""
                            className="w-10 h-10 rounded-[4px] object-cover border border-gray-100"
                            onError={(e) => {
                              e.currentTarget.src = "/product.png";
                            }}
                          />
                          <span className="truncate max-w-[200px] font-medium">
                            {item.title}
                          </span>
                        </div>
                      </td>
                      <td className="text-sm py-3 text-gray-500">
                        #{item._id?.slice(-6)}
                      </td>
                      <td className="text-sm py-3 capitalize">
                        {item.placeType}
                      </td>
                      <td className="text-sm py-3">
                        {item.address?.city || "N/A"}
                      </td>
                      <td className="text-sm py-3 text-gray-500">
                        {new Date(item.updatedAt).toLocaleDateString()}
                      </td>
                      <td className="py-3">
                        <span
                          className={`text-xs px-4 py-1 rounded-full font-medium ${
                            item.adminStatus === "Accepted"
                              ? "bg-[#CDE6D7] text-[#038136]"
                              : item.adminStatus === "Draft" ||
                                item.adminStatus === "Pending"
                              ? "bg-[#FFF1D9] text-[#FFB743]"
                              : "bg-[#F7CCD0] text-[#D60012]"
                          }`}
                        >
                          {item.adminStatus}
                        </span>
                      </td>
                      <td className="py-3">
                        <Link
                          className="w-8 h-8 flex items-center justify-center rounded-full bg-[#073A56] hover:scale-105 transition-transform"
                          href={`/dashboard/my-listing-tabs/my-listing-details/${item._id}`}
                        >
                          <Image
                            src="/eye-white-icon.svg"
                            alt="view"
                            width={14}
                            height={12}
                          />
                        </Link>
                      </td>
                      <td className="w-[30px]"></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination logic */}
        {totalItems > limit && (
          <div className="mt-6">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default MyListing;
