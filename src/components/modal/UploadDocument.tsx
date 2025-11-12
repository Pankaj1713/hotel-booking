"use client";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../ui/Button";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

export default function UploadDocument({ open, onClose }: ModalProps) {
  const handleContinue = () => {
    toast.success("Continue clicked!");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div
            className="modal-bg  p-[20px] sm:p-[40px] w-[90%] max-w-[630px]"
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            {/* <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-700 text-2xl font-bold hover:text-gray-900 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              ×
            </button> */}

            <h2 className="modal-heading mb-3.5">Upload Document</h2>
            <p className="modal-subheading mb-8.5">
              Upload document for verification
            </p>

            <div className="form-group">
              <select className="form-control select-control">
                <option>Select document</option>
                <option>Two</option>
                <option>Three</option>
              </select>
            </div>
            <div className="w-full h-[196px] border border-dashed border-color-2 rounded-[12px] relative">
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
              <input
                className="absolute w-full h-full cursor-pointer opacity-0"
                type="file"
              />
            </div>
            <div className="text-center mt-8">
              <Button
                className="min-w-[253px]"
                onClick={handleContinue}
                variant="primary"
              >
                Submit
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
