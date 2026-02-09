"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useInView } from "react-intersection-observer";
import { getAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import { User } from "lucide-react";

interface ShortUser {
  _id: string;
  name: string;
  image?: string;
}

interface ShortProperty {
  _id: string;
  title: string;
  address?: {
    city: string;
  };
}

type Short = {
  _id: string;
  thumbnail: string;
  description: string;
  viewsCount: number;
  likeCount: number;
  isLike: boolean;
  isSave: boolean;
  user?: ShortUser;
  propertyId?: ShortProperty;
};

interface SavedShortsProps {
  initialShorts: Short[];
  initialPage: number;
}

const ITEMS_PER_PAGE = 10;

const SavedShorts: React.FC<SavedShortsProps> = ({
  initialShorts,
  initialPage,
}) => {
  const [activeTab, setActiveTab] = useState("properties");
  const [shorts, setShorts] = useState<Short[]>(initialShorts);
  const [page, setPage] = useState(initialPage + 1);
  const [hasMore, setHasMore] = useState(
    initialShorts.length >= ITEMS_PER_PAGE
  );
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const { ref, inView } = useInView({
    threshold: 0,
    rootMargin: "100px",
  });

  const loadMoreShorts = async () => {
    if (isLoadingMore || !hasMore) return;

    setIsLoadingMore(true);
    try {
      const res = await getAPI(APIS.SAVED_SHORTS, {
        page: page,
        limit: ITEMS_PER_PAGE,
      });
      const newShorts = res?.data?.shorts || [];

      if (newShorts.length > 0) {
        setShorts((prev) => [...prev, ...newShorts]);
        setPage((prev) => prev + 1);
      }

      if (newShorts.length < ITEMS_PER_PAGE) {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Error loading more shorts:", error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  useEffect(() => {
    if (inView && activeTab === "shorts") {
      loadMoreShorts();
    }
  }, [inView, activeTab]);

  return (
    <div>
      <div className="container mx-auto mt-6 mb-16">
        <h5 className="text-[24px] font-semibold mb-6">Saved</h5>
        <div>
          <div className="flex justify-center border border-color rounded-full mb-6">
            <button
              onClick={() => setActiveTab("properties")}
              className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${
                activeTab === "properties"
                  ? "text-white bg-[#073A56]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Properties
            </button>
            <button
              onClick={() => setActiveTab("shorts")}
              className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${
                activeTab === "shorts"
                  ? "text-white bg-[#073A56]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Shorts
            </button>
          </div>

          <div className="mt-6">
            {activeTab === "properties" && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                  {[1, 2, 3].map((_, i) => (
                    <Link
                      key={i}
                      href="/saved-individual"
                      className="card cursor-pointer block"
                    >
                      <div>
                        <Image
                          className="rounded-[16px] w-full h-[197px] object-cover object-center"
                          src="/product.png"
                          alt="Icon"
                          width={304}
                          height={228}
                        />
                      </div>
                      <h4 className="text-[20px] font-semibold mt-3">Beirut</h4>
                      <p className="text-sm light-text-color mt-2">4 saved</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "shorts" && (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {shorts.length > 0 ? (
                    shorts.map((short, index) => {
                      const userImage = short.user?.image;
                      const userNameForInitial =
                        short.user?.name || short.propertyId?.title;
                      const initial = userNameForInitial
                        ? userNameForInitial.charAt(0).toUpperCase()
                        : null;

                      return (
                        <Link
                          key={`${short._id}-${index}`}
                          href={`/shorts?shortId=${short._id}`}
                          className="relative overflow-hidden rounded-[16px] h-[300px] md:h-[300px] block group md:flex-1"
                        >
                          <Image
                            className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                            src={short.thumbnail || "/placeholder-shorts.jpg"}
                            alt="Thumbnail"
                            width={305}
                            height={520}
                            unoptimized
                          />
                          <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.6)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10 pointer-events-none">
                            <div className="flex items-center gap-2 absolute left-4 bottom-4 w-[90%]">
                              <div className="relative w-[40px] h-[40px] flex-shrink-0">
                                {userImage ? (
                                  <Image
                                    className="rounded-full object-cover border border-white/30"
                                    src={userImage}
                                    alt="User"
                                    fill
                                    unoptimized
                                  />
                                ) : (
                                  <div className="w-full h-full rounded-full bg-[#073A56] border border-white/20 flex items-center justify-center text-white">
                                    {initial ? (
                                      <span className="text-sm font-bold">
                                        {initial}
                                      </span>
                                    ) : (
                                      <User size={20} />
                                    )}
                                  </div>
                                )}
                              </div>

                              <div className="flex-1 min-w-0">
                                <h6 className="text-base font-semibold text-white truncate">
                                  {short?.propertyId?.title || "Untitled Short"}
                                </h6>
                                <div className="flex items-center gap-3 mt-0.5">
                                  <p className="text-sm text-white/90 flex items-center gap-1.5">
                                    <Image
                                      className="w-[16px] h-[12px] opacity-80"
                                      src="/eye-icon.svg"
                                      alt="views"
                                      width={17}
                                      height={14}
                                    />
                                    {short.viewsCount || 0}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </Link>
                      );
                    })
                  ) : (
                    <div className="col-span-full text-center py-20 text-gray-500">
                      No saved shorts found.
                    </div>
                  )}
                </div>

                {hasMore && (
                  <div
                    ref={ref}
                    className="col-span-full flex justify-center py-8"
                  >
                    <div className="w-8 h-8 border-4 border-[#073A56] border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SavedShorts;
