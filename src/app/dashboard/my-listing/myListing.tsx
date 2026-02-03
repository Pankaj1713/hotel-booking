"use client";
import Image from "next/image";
import Link from "next/link";
import { useTransition } from "react";
import { MdHomeWork } from "react-icons/md";
import { useRouter } from "next/navigation";
import Pagination from "@/components/ui/Pagination/Pagination";

interface ListingItem {
  _id: string;
  title: string;
  placeType: string;
  adminStatus: string;
  updatedAt: string;
  photos?: { url: string }[];
  address?: { city?: string };
}

interface MyListingProps {
  initialListings: ListingItem[];
  activeStatus: string;
  currentPage: number;
  totalPages: number;
  limit: number;
}

const MyListing = ({
  initialListings,
  activeStatus,
  currentPage,
  totalPages,
  limit,
}: MyListingProps) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const filterMap: Record<string, string | null> = {
    all: "",
    active: "accepted",
    inactive: "inactive",
    drafts: "draft",
  };

  const tabFromStatus = (filter: string) => {
    const s = filter?.toLowerCase();
    if (s === "accepted") return "active";
    if (s === "inactive") return "inactive";
    if (s === "draft" || s === "pending") return "drafts";
    return "all";
  };

  const activeTab = tabFromStatus(activeStatus);

  const handleTabChange = (tab: string) => {
    const filter = filterMap[tab];
    const params = new URLSearchParams();

    if (filter) params.set("filter", filter);
    params.set("page", "0"); // Standardized to 1
    params.set("limit", String(limit));

    startTransition(() => {
      router.push(`/dashboard/my-listing?${params.toString()}`);
    });
  };

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams();

    // Maintain current filter
    const filterValue = filterMap[activeTab];
    if (filterValue) {
      params.set("filter", filterValue);
    }

    params.set("page", String(page));
    params.set("limit", String(limit));

    startTransition(() => {
      router.push(`/dashboard/my-listing?${params.toString()}`);
    });
  };

  return (
    <div
      className={isPending ? "opacity-70 transition-opacity" : "opacity-100"}
    >
      <div className="container mx-auto mt-6 mb-16 px-4">
        <h5 className="text-[24px] font-semibold mb-6">My Listing</h5>

        {/* Tabs Header */}
        <div className="overflow-x-auto no-scrollbar border border-color rounded-full">
          <div className="flex justify-center min-w-[650px]">
            {["all", "active", "inactive", "drafts"].map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`px-6 py-3 font-medium flex-1 rounded-full transition-all ${
                  activeTab === tab
                    ? "text-white bg-[#073A56]"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab === "all"
                  ? "All"
                  : tab === "active"
                  ? "Active"
                  : tab === "inactive"
                  ? "In Active"
                  : "Drafts"}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <div className="border-color-2 border rounded-[9px] overflow-hidden">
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
                    <th className="py-3 text-start font-medium text-sm">
                      TYPE
                    </th>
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
                  {initialListings.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-20 text-center">
                        <div className="flex flex-col items-center">
                          <MdHomeWork
                            className="text-gray-400 mb-4"
                            size={48}
                          />
                          <h3 className="text-[20px] font-semibold text-gray-700">
                            No Listings Found
                          </h3>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    initialListings.map((item, index) => {
                      const displayStatus =
                        item.adminStatus === "Pending"
                          ? "Draft"
                          : item.adminStatus;
                      return (
                        <tr
                          key={item._id}
                          className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50"
                        >
                          <td className="w-[30px]"></td>
                          <td className="text-sm py-3">
                            {String(index + 1).padStart(2, "0")}.
                          </td>
                          <td className="text-sm py-3">
                            <div className="flex items-center gap-1.5">
                              <img
                                src={item.photos?.[0]?.url || "/product.png"}
                                alt="listing"
                                className="w-[35px] h-[35px] rounded-[4px] object-cover"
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
                          <td className="text-sm py-3 capitalize">
                            {item.address?.city || "N/A"}
                          </td>
                          <td className="text-sm py-3 text-gray-500">
                            {new Date(item.updatedAt).toLocaleDateString()}
                          </td>
                          <td className="py-3">
                            <span
                              className={`text-xs inline-flex py-1 px-4 rounded-full font-medium ${
                                displayStatus === "Accepted"
                                  ? "text-[#038136] bg-[#CDE6D7]"
                                  : displayStatus === "Draft"
                                  ? "text-[#FFB743] bg-[#FFF1D9]"
                                  : "text-[#D60012] bg-[#F7CCD0]"
                              }`}
                            >
                              {displayStatus}
                            </span>
                          </td>
                          <td className="py-3">
                            <Link
                              className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] hover:scale-110 transition-transform"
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
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  );
};

export default MyListing;
