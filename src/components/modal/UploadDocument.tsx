"use client";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../ui/Button";
import { uploadToS3 } from "@/lib/s3Bucket";
import { APIS } from "@/api/endPoints";
import axios from "axios";
import { setUser } from "@/store/slices/authSlice";
import { useDispatch } from "react-redux";
import { getCookie } from "cookies-next";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

interface UploadResult {
  success: boolean;
  url?: string;
  name?: string;
  error?: string;
}

export default function UploadDocument({ open, onClose }: ModalProps) {
  const [fileUrl, setFileUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");

  const token = getCookie("userToken") as string | undefined;
  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  const dispatch = useDispatch();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setUploading(true);

    const result: UploadResult = await uploadToS3(selected);

    setUploading(false);

    if (result.success) {
      setFileUrl(result.url || "");

      const localUrl = URL.createObjectURL(selected);
      setPreview(localUrl);
    } else {
      toast.error(result.error || "Upload failed");
    }
  };

  const handleContinue = async () => {
    if (!fileUrl) {
      toast.error("Upload a document first!");
      return;
    }

    const payload = {
      document: {
        link: fileUrl,
        type: "image",
      },
    };

    try {
      const res = await axios.put(
        `${BASE_URL}${APIS.UPLOAD_DOCUMENT}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      const newToken = token;
      const user = res?.data?.data;

      dispatch(setUser({ user, token: newToken }));
      toast.success("Document uploaded successfully!");

      onClose();
    } catch (error: any) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Something went wrong!");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div
            // className="modal-bg p-[20px] sm:p-[40px] w-[90%] max-w-[630px]"
            className="modal-bg p-[20px] sm:p-[40px] w-[90%] max-w-[630px] max-h-[80vh] overflow-y-auto rounded-[12px]
  "
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="modal-heading mb-3.5">Upload Document</h2>
            <p className="modal-subheading mb-8.5">
              Upload document for verification
            </p>

            <div className="form-group">
              <select className="form-control select-control">
                <option>Select document</option>
                <option>Identity Card</option>
                <option>Other</option>
              </select>
            </div>

            {/* Upload Box */}
            <div className="w-full h-[196px] border border-dashed border-color-2 rounded-[12px] relative">
              {uploading ? (
                <div className="absolute w-full h-full flex justify-center items-center">
                  <span className="text-sm font-medium animate-pulse">
                    Uploading...
                  </span>
                </div>
              ) : (
                <div className="absolute w-full h-full flex justify-center items-center">
                  <div>
                    <i className="flex justify-center mb-5">
                      <Image
                        src="/upload-gray-icon.svg"
                        alt="Icon"
                        width={28}
                        height={34}
                      />
                    </i>
                    <span className="outline-btn">Upload Document</span>
                  </div>
                </div>
              )}

              <input
                className="absolute w-full h-full cursor-pointer opacity-0"
                type="file"
                onChange={handleFileChange}
                accept="image/png, image/jpeg, application/pdf"
              />
            </div>

            {/* Preview Below */}
            {preview && (
              <div className="mt-5 border rounded-lg p-3 bg-gray-50">
                <h4 className="font-medium mb-2">Preview</h4>
                <img src={preview} className="w-full h-auto object-contain" />

                {/* show uploaded S3 URL */}
                {fileUrl && (
                  <p className="mt-3 text-xs text-green-600 break-all">
                    {fileUrl}
                  </p>
                )}
              </div>
            )}

            <div className="text-center mt-8">
              <Button
                disabled={uploading}
                className="min-w-[253px]"
                onClick={handleContinue}
                variant="primary"
              >
                Continue
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
