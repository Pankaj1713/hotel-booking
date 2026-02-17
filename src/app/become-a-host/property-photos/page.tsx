"use client";
import { APIS } from "@/api/endPoints";
import { getAPI, putAPI } from "@/api/services";
import HostHeader from "@/components/common/Header-host";
import DeleteModal from "@/components/modal/DeleteModal";
import Button from "@/components/ui/Button";
import { uploadToS3, deleteFromS3 } from "@/lib/s3Bucket";
import { getS3Key } from "@/utils/utils";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function PropertyPhotos() {
  const router = useRouter();

  const [photos, setPhotos] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [coverIndex, setCoverIndex] = useState<number | null>(null);
  const [photoUrls, setPhotoUrls] = useState<(string | undefined)[]>([]);
  const [photoKeys, setPhotoKeys] = useState<(string | undefined)[]>([]);
  const [uploading, setUploading] = useState<boolean[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);

  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const type = searchParams.get("type");

  useEffect(() => {
    const getPropertyDetail = async () => {
      try {
        const res = await getAPI(`${APIS.GET_MY_PROPERTIES}?propertyId=${id}`);
        const photos = res?.data?.photos || [];

        if (photos.length > 0) {
          const urls = photos.map((p: any) => p.url);
          const keys = photos.map((p: any) => getS3Key(p.url));
          setPreviewUrls(urls);
          setPhotoUrls(urls);
          setPhotoKeys(keys);
          setUploading(new Array(urls.length).fill(false));
          setCoverIndex(0);
        }
      } catch (error) {
        console.error(error);
      }
    };
    getPropertyDetail();
  }, [id]);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const fileArray = Array.from(files);
    // const oldLength = photos.length;
    const oldLength = photoUrls.length;

    // local previews
    const newPreviews = fileArray.map((file) => URL.createObjectURL(file));
    setPreviewUrls((prev) => [...prev, ...newPreviews]);

    // merge into photos array
    setPhotos((prev) => [...prev, ...fileArray]);

    // start loader for each new file
    setUploading((prev) => [...prev, ...fileArray.map(() => true)]);

    // upload 1 by 1
    for (let i = 0; i < fileArray.length; i++) {
      const file = fileArray[i];
      const indexToUpdate = oldLength + i;

      const res = await uploadToS3(file);

      if (res) {
        // store S3 URL
        setPhotoUrls((prev) => {
          const updated = [...prev];
          updated[indexToUpdate] = res.url;
          return updated;
        });

        // store S3 Key
        setPhotoKeys((prev) => {
          const updated = [...prev];
          updated[indexToUpdate] = res.name;
          return updated;
        });
      }

      // stop loader for that index
      setUploading((prev) => {
        const updated = [...prev];
        updated[indexToUpdate] = false;
        return updated;
      });
    }
    toast.success("Photos uploaded successfully");

    if (coverIndex === null) setCoverIndex(0);
  };

  // -------------------------------
  // DELETE (REMOVE FROM S3)
  // -------------------------------
  const handleDelete = async (index: number) => {
    const key = photoKeys[index];
    if (key) await deleteFromS3(key);

    setPhotos((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
    setPhotoUrls((prev) => prev.filter((_, i) => i !== index));
    setPhotoKeys((prev) => prev.filter((_, i) => i !== index));
    setUploading((prev) => prev.filter((_, i) => i !== index));

    if (index === coverIndex) {
      setCoverIndex(previewUrls.length - 1 ? 0 : null);
    } else if (coverIndex !== null && index < coverIndex) {
      setCoverIndex(coverIndex - 1);
    }
  };
  const confirmDelete = async () => {
    if (deleteIndex === null) return;

    setDeleting(true);
    try {
      await handleDelete(deleteIndex);
      toast.success("Photo deleted successfully");
    } catch (error) {
      toast.error("Failed to delete photo");
      console.error(error);
    } finally {
      setDeleting(false);
      setShowDeleteModal(false);
      setDeleteIndex(null);
    }
  };

  const handleReplacePhoto = async (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const oldKey = photoKeys[index];
    if (oldKey) await deleteFromS3(oldKey);

    // update preview
    setPreviewUrls((prev) => {
      const updated = [...prev];
      updated[index] = URL.createObjectURL(file);
      return updated;
    });

    // start loader
    setUploading((prev) => {
      const updated = [...prev];
      updated[index] = true;
      return updated;
    });

    // upload new one
    const res = await uploadToS3(file);

    if (res.success) {
      setPhotoUrls((prev) => {
        const updated = [...prev];
        updated[index] = res.url;
        return updated;
      });

      setPhotoKeys((prev) => {
        const updated = [...prev];
        updated[index] = res.name;
        return updated;
      });
    }

    setUploading((prev) => {
      const updated = [...prev];
      updated[index] = false;
      return updated;
    });
  };

  const handleNext = async () => {
    if (photoUrls.length < 5) {
      toast.error("Please upload at least 5 photos to continue");
      return;
    }

    setIsSubmitting(true);

    const payload = {
      propertyId: id,
      photos: photoUrls.map((url) => ({
        type: "image",
        url,
      })),
      stepCount: 6,
    };

    try {
      await putAPI(APIS.UPDATE_PROPERTY, payload);
      if (type) {
        router.back();
      } else {
        router.push(`/become-a-host/create-title?id=${id}`);
      }
    } catch (error) {
      console.error("Failed to submit photos", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => router.back();

  return (
    <div>
      <HostHeader onSaveExit={handleNext} />
      <div className="container mx-auto">
        <div className="flex">
          <div className="w-full xl:w-[55%] relative">
            <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
              <h2 className="text-[32px] font-bold my-8">
                {id ? "Edit Photos" : "Add photos to your listing"}{" "}
                <span className="text-[24px] font-medium">
                  (Choose at least 5 photos)
                </span>
              </h2>

              <p className="mb-8 leading-5 light-text-color">
                Upload at least one photo to publish your listing...
              </p>

              <div className="w-full h-[196px] border border-dashed border-color-2 rounded-[12px] relative">
                <div className="absolute w-full h-full flex justify-center items-center">
                  <div>
                    <i className="flex justify-center mb-5">
                      <Image
                        src="/upload-gray-icon.svg"
                        alt="Upload"
                        width={28}
                        height={34}
                      />
                    </i>
                    <span className="primary-btn">Upload Photos</span>
                  </div>
                </div>

                <input
                  className="absolute w-full h-full cursor-pointer opacity-0"
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                />
              </div>

              {previewUrls.length > 0 && (
                <div className="grid grid-cols-2 gap-1 mt-7">
                  {previewUrls.map((src, index) => (
                    <div className="relative" key={index}>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        id={`edit-input-${index}`}
                        onChange={(e) => handleReplacePhoto(e, index)}
                      />

                      <div className="flex flex-col sm:flex-row justify-between absolute top-3 left-3 right-3 bottom-3">
                        <div>
                          {coverIndex === index && (
                            <span className="text-[12px] text-white bg-[rgba(18,18,18,0.48)] px-2 py-1 rounded-[4px]">
                              Cover Photo
                            </span>
                          )}
                        </div>

                        <div className="flex gap-1">
                          <button
                            onClick={() =>
                              document
                                .getElementById(`edit-input-${index}`)
                                ?.click()
                            }
                            className="w-[32px] h-[32px] bg-white rounded-full flex justify-center items-center hover:bg-gray-200"
                          >
                            <Image
                              src="/pencil-black-icon.svg"
                              width={14}
                              height={14}
                              alt="Edit"
                            />
                          </button>

                          {/* Delete */}
                          <button
                            onClick={() => {
                              setDeleteIndex(index);
                              setShowDeleteModal(true);
                            }}
                            className="w-[32px] h-[32px] bg-white rounded-full flex justify-center items-center hover:bg-red-200"
                          >
                            <Image
                              src="/delete-black-icon.svg"
                              width={11}
                              height={14}
                              alt="Delete"
                            />
                          </button>
                        </div>
                      </div>

                      {uploading[index] && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-[12px]">
                          <div className="loader"></div>
                        </div>
                      )}

                      <Image
                        src={photoUrls[index] || src}
                        alt="Uploaded"
                        width={340}
                        height={176}
                        className="w-full h-[176px] rounded-[12px] object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* FOOTER UI (unchanged) */}
            <div className="sticky xl:absolute bottom-0 left-0 right-0 pb-8 bg-white pr-0 xl:pr-16">
              <div className="border-t border-color-2 pt-4 flex justify-between items-center">
                <Button
                  onClick={handleBack}
                  variant="transparent"
                  className="flex items-center gap-5"
                  type="button"
                >
                  <Image
                    src="/chevron-arrow-black-left.svg"
                    alt="Back"
                    width={7}
                    height={11}
                  />
                  Back
                </Button>

                {id && (
                  <Button
                    onClick={handleNext}
                    variant="primary"
                    disabled={isSubmitting}
                    className="flex items-center gap-5 disabled:opacity-50"
                  >
                    {isSubmitting ? "Saving..." : type ? "Save" : "Next"}
                    {!isSubmitting && (
                      <Image
                        src="/chevron-arrow-white-right.svg"
                        alt="Next"
                        width={7}
                        height={11}
                      />
                    )}
                  </Button>
                )}
              </div>
            </div>
            <DeleteModal
              open={showDeleteModal}
              title="Delete photo?"
              description="This photo will be permanently removed."
              confirmText="Delete"
              cancelText="Cancel"
              loading={deleting}
              onCancel={() => {
                setShowDeleteModal(false);
                setDeleteIndex(null);
              }}
              onConfirm={confirmDelete}
            />
          </div>

          {/* RIGHT SIDE UI unchanged */}
          <div className="w-[45%] hidden xl:flex">
            <Image
              src="/step-seven-img.png"
              alt="Side Banner"
              width={614}
              height={1024}
              className="w-full h-[calc(100vh-90px)] object-cover object-center"
            />
          </div>
        </div>
      </div>

      {/* Loader CSS */}
      <style jsx>{`
        .loader {
          width: 28px;
          height: 28px;
          border: 4px solid #fff;
          border-top-color: transparent;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}

// "use client";
// import { APIS } from "@/api/endPoints";
// import { getAPI, putAPI } from "@/api/services";
// import HostHeader from "@/components/common/Header-host";
// import DeleteModal from "@/components/modal/DeleteModal";
// import Button from "@/components/ui/Button";
// import { uploadToS3, deleteFromS3 } from "@/lib/s3Bucket";
// import { getS3Key } from "@/utils/utils";
// import Image from "next/image";
// import { useRouter, useSearchParams } from "next/navigation";
// import { useEffect, useState } from "react";
// import { toast } from "sonner";

// // ✅ 1. Define Categories
// const PHOTO_CATEGORIES = [
//   "Living Room",
//   "Bedroom",
//   "Kitchen",
//   "Bathroom",
//   "Exterior",
//   "Pool",
//   "Garden",
//   "View",
//   "Other",
// ];

// export default function PropertyPhotos() {
//   const router = useRouter();

//   const [photos, setPhotos] = useState<File[]>([]);
//   const [previewUrls, setPreviewUrls] = useState<string[]>([]);
//   const [coverIndex, setCoverIndex] = useState<number | null>(0); // Default 0

//   const [photoUrls, setPhotoUrls] = useState<(string | undefined)[]>([]);
//   const [photoKeys, setPhotoKeys] = useState<(string | undefined)[]>([]);
//   // ✅ 2. New State for Categories
//   const [categories, setCategories] = useState<string[]>([]);

//   const [uploading, setUploading] = useState<boolean[]>([]);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [deleteIndex, setDeleteIndex] = useState<number | null>(null);
//   const [deleting, setDeleting] = useState(false);

//   const searchParams = useSearchParams();
//   const id = searchParams.get("id");
//   const type = searchParams.get("type");

//   useEffect(() => {
//     const getPropertyDetail = async () => {
//       try {
//         const res = await getAPI(`${APIS.GET_MY_PROPERTIES}?propertyId=${id}`);
//         const apiPhotos = res?.data?.photos || [];

//         if (apiPhotos.length > 0) {
//           const urls = apiPhotos.map((p: any) => p.url);
//           const keys = apiPhotos.map((p: any) => getS3Key(p.url));
//           // ✅ Load existing categories or default to "Other"
//           const cats = apiPhotos.map((p: any) => p.category || "Other");

//           // Find which one is main
//           const mainIndex = apiPhotos.findIndex((p: any) => p.isMain);

//           setPreviewUrls(urls);
//           setPhotoUrls(urls);
//           setPhotoKeys(keys);
//           setCategories(cats);
//           setUploading(new Array(urls.length).fill(false));
//           setCoverIndex(mainIndex >= 0 ? mainIndex : 0);
//         }
//       } catch (error) {
//         console.error(error);
//       }
//     };
//     if (id) getPropertyDetail();
//   }, [id]);

//   const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files;
//     if (!files) return;

//     const fileArray = Array.from(files);
//     const oldLength = photoUrls.length;

//     // local previews
//     const newPreviews = fileArray.map((file) => URL.createObjectURL(file));
//     setPreviewUrls((prev) => [...prev, ...newPreviews]);

//     // merge into photos array
//     setPhotos((prev) => [...prev, ...fileArray]);

//     // ✅ Initialize categories for new files
//     setCategories((prev) => [
//       ...prev,
//       ...new Array(fileArray.length).fill("Other"),
//     ]);

//     // start loader for each new file
//     setUploading((prev) => [...prev, ...fileArray.map(() => true)]);

//     // upload 1 by 1
//     for (let i = 0; i < fileArray.length; i++) {
//       const file = fileArray[i];
//       const indexToUpdate = oldLength + i;

//       const res = await uploadToS3(file);

//       if (res) {
//         setPhotoUrls((prev) => {
//           const updated = [...prev];
//           updated[indexToUpdate] = res.url;
//           return updated;
//         });

//         setPhotoKeys((prev) => {
//           const updated = [...prev];
//           updated[indexToUpdate] = res.name;
//           return updated;
//         });
//       }

//       setUploading((prev) => {
//         const updated = [...prev];
//         updated[indexToUpdate] = false;
//         return updated;
//       });
//     }
//     toast.success("Photos uploaded successfully");

//     if (coverIndex === null) setCoverIndex(0);
//   };

//   // ✅ Handle Category Selection
//   const handleCategoryChange = (index: number, value: string) => {
//     const updated = [...categories];
//     updated[index] = value;
//     setCategories(updated);
//   };

//   const handleDelete = async (index: number) => {
//     const key = photoKeys[index];
//     if (key) await deleteFromS3(key);

//     setPhotos((prev) => prev.filter((_, i) => i !== index));
//     setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
//     setPhotoUrls((prev) => prev.filter((_, i) => i !== index));
//     setPhotoKeys((prev) => prev.filter((_, i) => i !== index));
//     // ✅ Remove category
//     setCategories((prev) => prev.filter((_, i) => i !== index));
//     setUploading((prev) => prev.filter((_, i) => i !== index));

//     if (index === coverIndex) {
//       setCoverIndex(0); // reset to first if cover deleted
//     } else if (coverIndex !== null && index < coverIndex) {
//       setCoverIndex(coverIndex - 1);
//     }
//   };

//   const confirmDelete = async () => {
//     if (deleteIndex === null) return;
//     setDeleting(true);
//     try {
//       await handleDelete(deleteIndex);
//       toast.success("Photo deleted successfully");
//     } catch (error) {
//       toast.error("Failed to delete photo");
//     } finally {
//       setDeleting(false);
//       setShowDeleteModal(false);
//       setDeleteIndex(null);
//     }
//   };

//   const handleNext = async () => {
//     // Filter out undefined URLs (failed uploads)
//     const validPhotos = photoUrls.filter(Boolean);

//     if (validPhotos.length < 5) {
//       toast.error("Please upload at least 5 photos to continue");
//       return;
//     }

//     setIsSubmitting(true);

//     // ✅ Construct Payload with Category & isMain
//     const payload = {
//       propertyId: id,
//       photos: photoUrls.map((url, index) => ({
//         type: "image",
//         url: url,
//         category: categories[index] || "Other", // Send Category
//         isMain: index === coverIndex, // Send Main Flag
//       })),
//       stepCount: 6,
//     };

//     try {
//       await putAPI(APIS.UPDATE_PROPERTY, payload);
//       if (type) {
//         router.back();
//       } else {
//         router.push(`/become-a-host/create-title?id=${id}`);
//       }
//     } catch (error) {
//       console.error("Failed to submit photos", error);
//       toast.error("Something went wrong. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleBack = () => router.back();

//   return (
//     <div>
//       <HostHeader onSaveExit={handleNext} />
//       <div className="container mx-auto">
//         <div className="flex">
//           <div className="w-full xl:w-[55%] relative">
//             <div className="h-[calc(100vh-190px)] xl:h-[calc(100vh-162px)] overflow-y-auto pb-14 pr-0 xl:pr-16">
//               <h2 className="text-[32px] font-bold my-8">
//                 {id ? "Edit Photos" : "Add photos to your listing"}{" "}
//                 <span className="text-[24px] font-medium text-gray-500">
//                   (Min 5)
//                 </span>
//               </h2>

//               <p className="mb-8 leading-5 light-text-color">
//                 Upload photos and select a category for each to help guests
//                 understand your layout.
//               </p>

//               {/* Upload Box */}
//               <div className="w-full h-[140px] border border-dashed border-color-2 rounded-[12px] relative bg-gray-50 hover:bg-gray-100 transition">
//                 <div className="absolute w-full h-full flex justify-center items-center pointer-events-none">
//                   <div className="text-center">
//                     <i className="flex justify-center mb-2">
//                       <Image
//                         src="/upload-gray-icon.svg"
//                         alt="Upload"
//                         width={28}
//                         height={34}
//                       />
//                     </i>
//                     <span className="primary-btn text-sm">Upload Photos</span>
//                   </div>
//                 </div>
//                 <input
//                   className="absolute w-full h-full cursor-pointer opacity-0"
//                   type="file"
//                   multiple
//                   accept="image/*"
//                   onChange={handleFileUpload}
//                 />
//               </div>

//               {previewUrls.length > 0 && (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
//                   {previewUrls.map((src, index) => (
//                     <div
//                       className="relative group border rounded-[12px] p-2 bg-white shadow-sm"
//                       key={index}
//                     >
//                       {/* Image */}
//                       <div className="relative w-full h-[200px] rounded-[8px] overflow-hidden">
//                         <Image
//                           src={photoUrls[index] || src}
//                           alt="Uploaded"
//                           fill
//                           className="object-cover"
//                         />

//                         {/* Cover Label Overlay */}
//                         {coverIndex === index && (
//                           <div className="absolute top-2 left-2 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded">
//                             ★ Cover Photo
//                           </div>
//                         )}

//                         {/* Loading Overlay */}
//                         {uploading[index] && (
//                           <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
//                             <div className="loader"></div>
//                           </div>
//                         )}

//                         {/* Delete Button */}
//                         <button
//                           onClick={() => {
//                             setDeleteIndex(index);
//                             setShowDeleteModal(true);
//                           }}
//                           className="absolute top-2 right-2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center hover:bg-red-100 transition shadow-sm z-20"
//                         >
//                           <Image
//                             src="/delete-black-icon.svg"
//                             width={10}
//                             height={12}
//                             alt="Delete"
//                           />
//                         </button>
//                       </div>

//                       {/* Controls Below Image */}
//                       <div className="mt-3 space-y-2">
//                         {/* Category Dropdown */}
//                         <select
//                           className="w-full h-[40px] border border-gray-300 rounded-[8px] px-3 text-sm bg-white focus:border-black outline-none"
//                           value={categories[index] || "Other"}
//                           onChange={(e) =>
//                             handleCategoryChange(index, e.target.value)
//                           }
//                         >
//                           {PHOTO_CATEGORIES.map((cat) => (
//                             <option key={cat} value={cat}>
//                               {cat}
//                             </option>
//                           ))}
//                         </select>

//                         {/* Set Cover Button */}
//                         <button
//                           onClick={() => setCoverIndex(index)}
//                           className={`w-full py-2 text-xs font-semibold rounded-[8px] border transition-colors ${
//                             coverIndex === index
//                               ? "bg-black text-white border-black"
//                               : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
//                           }`}
//                         >
//                           {coverIndex === index
//                             ? "Cover Photo Selected"
//                             : "Set as Cover Photo"}
//                         </button>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {/* Footer */}
//             <div className="sticky xl:absolute bottom-0 left-0 right-0 pb-8 bg-white pr-0 xl:pr-16 z-30">
//               <div className="border-t border-color-2 pt-4 flex justify-between items-center">
//                 <Button
//                   onClick={handleBack}
//                   variant="transparent"
//                   className="flex items-center gap-5"
//                 >
//                   <Image
//                     src="/chevron-arrow-black-left.svg"
//                     alt="Back"
//                     width={7}
//                     height={11}
//                   />
//                   Back
//                 </Button>

//                 <Button
//                   onClick={handleNext}
//                   variant="primary"
//                   disabled={isSubmitting}
//                   className="flex items-center gap-5 disabled:opacity-50"
//                 >
//                   {isSubmitting ? "Saving..." : type ? "Save" : "Next"}
//                 </Button>
//               </div>
//             </div>

//             <DeleteModal
//               open={showDeleteModal}
//               title="Delete photo?"
//               description="This photo will be permanently removed."
//               confirmText="Delete"
//               cancelText="Cancel"
//               loading={deleting}
//               onCancel={() => {
//                 setShowDeleteModal(false);
//                 setDeleteIndex(null);
//               }}
//               onConfirm={confirmDelete}
//             />
//           </div>

//           {/* Right Side Banner */}
//           <div className="w-[45%] hidden xl:flex">
//             <Image
//               src="/step-seven-img.png"
//               alt="Side Banner"
//               width={614}
//               height={1024}
//               className="w-full h-[calc(100vh-90px)] object-cover object-center"
//             />
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .loader {
//           width: 28px;
//           height: 28px;
//           border: 4px solid #fff;
//           border-top-color: transparent;
//           border-radius: 50%;
//           animation: spin 0.8s linear infinite;
//         }
//         @keyframes spin {
//           to {
//             transform: rotate(360deg);
//           }
//         }
//       `}</style>
//     </div>
//   );
// }
