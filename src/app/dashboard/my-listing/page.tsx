"use client";
import { APIS } from "@/api/endPoints";
import { getAPI } from "@/api/services";
import Image from "next/image";
import { useEffect, useState } from "react";
import { MdHomeWork } from "react-icons/md";

const SkeletonRow = () => (
  <tr>
    <td className="w-[30px]"></td>
    {Array.from({ length: 8 }).map((_, index) => (
      <td key={index} className="py-4">
        <div className="animate-pulse bg-gray-200 h-4 w-24 rounded"></div>
      </td>
    ))}
    <td className="w-[30px]"></td>
  </tr>
);

interface ListingItem {
  _id: string;
  title: string;
  placeType: string;
  adminStatus: "Accepted" | "Pending" | "Inactive" | string;
  updatedAt: string;
  photos?: { url: string }[];
  address?: {
    city?: string;
  };
}

const MyListing = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [listingData, setListingData] = useState<ListingItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Fetch API data
  useEffect(() => {
    const getMyListing = async () => {
      setLoading(true);
      const res = await getAPI(APIS.GET_MY_LISTING, { page, limit });

      setListingData(res?.data?.activities || []);
      setLoading(false);
    };

    getMyListing();
  }, []);

  // Filter Data based on Tab
  const filteredData = listingData.filter((item) => {
    if (activeTab === "all") return true;
    if (activeTab === "active") return item.adminStatus === "Accepted";
    if (activeTab === "inactive") return item.adminStatus === "Inactive";
    if (activeTab === "drafts") return item.adminStatus === "Pending";
    return true;
  });

  console.log({ filteredData });

  return (
    <div>
      <div className="container mx-auto mt-6 mb-16">
        <h5 className="text-[24px] font-semibold mb-6">My Listing</h5>

        {/* Tabs Header */}
        <div className="overflow-x-auto no-scrollbar border border-color rounded-full">
          <div className="flex justify-center min-w-[650px]">
            {["all", "active", "inactive", "drafts"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${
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

        {/* TAB CONTENT */}
        <div className="mt-6">
          <section>
            <div className="border-color-2 border rounded-[9px] overflow-hidden">
              <div className="overflow-x-auto w-full no-scrollbar">
                <table className="w-full min-w-[1200px]">
                  <thead>
                    <tr>
                      <th className="bg-[#F8F3F3] w-[30px] rounded-tl-[9px]"></th>
                      <th className="bg-[#F8F3F3] py-3 text-start font-medium text-sm">
                        SR. NO.
                      </th>
                      <th className="bg-[#F8F3F3] py-3 text-start font-medium text-sm">
                        LISTING NAME
                      </th>
                      <th className="bg-[#F8F3F3] py-3 text-start font-medium text-sm">
                        LISTING ID
                      </th>
                      <th className="bg-[#F8F3F3] py-3 text-start font-medium text-sm">
                        TYPE
                      </th>
                      <th className="bg-[#F8F3F3] py-3 text-start font-medium text-sm">
                        LOCATION
                      </th>
                      <th className="bg-[#F8F3F3] py-3 text-start font-medium text-sm">
                        LAST MODIFIED
                      </th>
                      <th className="bg-[#F8F3F3] py-3 text-start font-medium text-sm">
                        STATUS
                      </th>
                      <th className="bg-[#F8F3F3] py-3 w-13 text-start font-medium text-sm">
                        ACTION
                      </th>
                      <th className="bg-[#F8F3F3] w-[30px] rounded-tr-[9px]"></th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading &&
                      [...Array(3)].map((_, i) => <SkeletonRow key={i} />)}

                    {!loading && filteredData.length === 0 && (
                      <tr>
                        <td colSpan={10}>
                          <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                            <div className="flex items-center justify-center w-24 h-24 rounded-full bg-gray-100 mb-4">
                              <MdHomeWork className="text-gray-400" size={48} />
                            </div>

                            <h3 className="text-[20px] font-semibold text-gray-700">
                              No Listings Found
                            </h3>

                            <p className="text-gray-500 text-sm mt-2 mb-5 max-w-md">
                              You haven’t added any listings yet. Start by
                              creating your first property listing!
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}

                    {/* DATA ROWS */}
                    {!loading &&
                      filteredData.map((item, index) => (
                        <tr key={item._id}>
                          <td className="w-[30px]"></td>

                          {/* SR NO */}
                          <td className="text-sm light-text-color py-3">
                            {String(index + 1).padStart(2, "0")}.
                          </td>

                          {/* LISTING NAME + IMAGE */}
                          <td className="text-sm py-3">
                            <p className="flex items-center gap-1.5 text-sm">
                              <Image
                                src={"/product.png"}
                                alt="listing"
                                width={35}
                                height={35}
                                className="w-[35px] h-[35px] rounded-[4px] object-cover"
                              />
                              {item.title}
                            </p>
                          </td>

                          {/* LISTING ID */}
                          <td className="text-sm py-3">
                            #{item._id?.slice(-6)}
                          </td>

                          {/* TYPE */}
                          <td className="text-sm py-3 capitalize">
                            {item.placeType}
                          </td>

                          {/* LOCATION */}
                          <td className="text-sm py-3 capitalize">
                            {item.address?.city}
                          </td>

                          {/* LAST MODIFIED */}
                          <td className="text-sm py-3">
                            {new Date(item.updatedAt).toLocaleDateString()}
                          </td>

                          {/* STATUS */}
                          <td className="py-3">
                            <span
                              className={`text-xs inline-flex py-1 px-4 rounded-full
                                ${
                                  item.adminStatus === "Accepted"
                                    ? "text-[#038136] bg-[#CDE6D7]"
                                    : item.adminStatus === "Pending"
                                    ? "text-[#FFB743] bg-[#FFF1D9]"
                                    : "text-[#D60012] bg-[#F7CCD0]"
                                }
                              `}
                            >
                              {item.adminStatus}
                            </span>
                          </td>

                          {/* ACTION */}
                          <td className="py-3">
                            <a
                              className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] hover:bg-gray-400"
                              href="javascript://"
                            >
                              <Image
                                src="/eye-white-icon.svg"
                                alt="view"
                                width={14}
                                height={12}
                              />
                            </a>
                          </td>

                          <td className="w-[30px]"></td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default MyListing;
