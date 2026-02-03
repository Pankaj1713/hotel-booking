"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import InfiniteScroll from "react-infinite-scroll-component";
import { postAPI, getAPI, deleteAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import {
  uploadToS3,
  generateVideoThumbnail,
  deleteFromS3,
} from "@/lib/s3Bucket";
import { toast } from "sonner";
import { MdDelete } from "react-icons/md";
import { FiEye } from "react-icons/fi";
import DeleteModal from "@/components/modal/DeleteModal";
import { getS3Key } from "@/utils/utils";

const LIMIT = 10;

const ShortsTab = ({ id, title }: { id: string; title: any }) => {
  const [shorts, setShorts] = useState<any[]>([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedShort, setSelectedShort] = useState<any>(null);
  const [deleting, setDeleting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchShorts = async (pageNo: number, reset = false) => {
    if (loading && !reset) return;

    try {
      setLoading(true);

      const response = await getAPI(
        `${APIS.GET_MY_SHORTS}?page=${pageNo}&limit=${LIMIT}&propertyId=${id}`
      );

      const apiData = response?.data;
      if (!apiData) return;

      const newShorts = apiData.short || [];
      const totalCount = apiData.total || 0;

      setTotal(totalCount);

      setShorts((prev) => (reset ? newShorts : [...prev, ...newShorts]));
      setPage(pageNo + 1);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (page === 0) {
      fetchShorts(0, true);
    }
  }, [id, page]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 100 * 1024 * 1024) {
      toast.error("File size exceeds 100MB");
      return;
    }

    setUploading(true);
    try {
      const thumbFile = await generateVideoThumbnail(file);

      const [videoRes, thumbRes] = await Promise.all([
        uploadToS3(file),
        uploadToS3(thumbFile),
      ]);

      if (videoRes.success && thumbRes.success) {
        const payload = {
          shorts: [
            {
              link: videoRes.url,
              type: "video",
              description: file.name,
              propertyId: id,
              thumbnail: thumbRes.url,
            },
          ],
        };

        // 4. Hit Backend
        const res = await postAPI(APIS.UPLOAD_SHORTS, payload);
        if (res?.statusCode === 200) {
          toast.success("Short uploaded successfully");

          setShorts([]);
          setTotal(0);
          setPage(0);
        }
      }
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const confirmDelete = async () => {
    if (!selectedShort) return;

    try {
      setDeleting(true);

      await deleteAPI(`${APIS.DELETE_SHORTS}?shortId=${selectedShort._id}`);

      const videoKey = getS3Key(selectedShort.link);
      const thumbKey = getS3Key(selectedShort.thumbnail);

      await Promise.all([deleteFromS3(videoKey), deleteFromS3(thumbKey)]);

      setShorts((prev) => prev.filter((s) => s._id !== selectedShort._id));
      setTotal((prev) => prev - 1);

      toast.success("Short deleted successfully");
    } catch (err) {
      toast.error("Failed to delete short");
      console.error(err);
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
      setSelectedShort(null);
    }
  };

  return (
    <section>
      <div>
        <label className="text-[20px] font-bold mb-4 inline-block">
          Shorts
        </label>

        <div className="w-full h-[196px] border border-dashed border-color-2 rounded-[12px] relative bg-gray-50">
          <div className="absolute w-full h-full flex justify-center items-center">
            <div className="text-center">
              {uploading ? (
                <div className="flex flex-col items-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#073A56] mb-2"></div>
                  <p className="text-sm font-medium text-[#073A56]">
                    Processing Video...
                  </p>
                </div>
              ) : (
                <>
                  <Image
                    src="/upload-gray-icon.svg"
                    alt="Icon"
                    width={28}
                    height={34}
                    className="mx-auto mb-5"
                  />
                  <p className="text-sm light-text-color mb-3">
                    Upload short video (max 100 mb)
                  </p>
                  <span className="primary-btn">Upload Shorts</span>
                </>
              )}
            </div>
          </div>

          <input
            ref={fileInputRef}
            className="absolute w-full h-full cursor-pointer opacity-0"
            type="file"
            accept="video/*"
            onChange={handleFileUpload}
            disabled={uploading}
          />
        </div>
      </div>

      {/* Listing Section */}
      <div className="mt-6">
        <label className="text-[20px] font-bold mb-4 inline-block">
          Uploaded Shorts
        </label>

        {/* Initial Loading Skeleton */}
        {loading && shorts.length === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-full h-[520px] bg-gray-200 animate-pulse rounded-[16px]"
              />
            ))}
          </div>
        )}

        {/* Infinite Scroll List */}
        {shorts.length > 0 ? (
          <InfiniteScroll
            dataLength={shorts.length}
            next={() => fetchShorts(page)}
            hasMore={shorts.length < total}
            loader={
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-5">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="w-full h-[300px] md:h-[300px]  bg-gray-200 animate-pulse rounded-[16px]"
                  />
                ))}
              </div>
            }
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {shorts.map((short: any, index: number) => (
                <div
                  key={short._id || index}
                  className="card relative overflow-hidden rounded-[16px] h-[300px] md:h-[300px] md:flex-1"
                >
                  <Image
                    src={short.thumbnail || "/product.png"}
                    alt="Thumbnail"
                    fill
                    className="object-cover"
                  />

                  {/* Delete Button */}
                  <div
                    className="absolute z-20 flex justify-end p-4 left-0 right-0"
                    onClick={() => {
                      setSelectedShort(short);
                      setShowDeleteModal(true);
                    }}
                  >
                    <button className="w-[32px] h-[32px] bg-white rounded-full flex items-center justify-center hover:bg-red-100 transition-colors">
                      <MdDelete />
                    </button>
                  </div>

                  {/* Overlay */}
                  <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.6)_100%)] absolute inset-0 z-10 flex flex-col justify-end p-4">
                    <h6 className="text-base font-semibold text-white line-clamp-1">
                      {title || "Untitled Short"}
                    </h6>
                    <p className="text-sm text-white flex items-center gap-1">
                      <FiEye />
                      {short.viewsCount || 0} views . 100 likes
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </InfiniteScroll>
        ) : (
          !loading && (
            <p className="text-center py-20 border-2 border-dashed rounded-[16px] text-gray-400">
              No shorts found for this property
            </p>
          )
        )}
      </div>
      <DeleteModal
        open={showDeleteModal}
        title="Delete short?"
        description="This video will be permanently deleted."
        confirmText="Delete"
        cancelText="Cancel"
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => {
          setShowDeleteModal(false);
          setSelectedShort(null);
        }}
      />
    </section>
  );
};

export default ShortsTab;
