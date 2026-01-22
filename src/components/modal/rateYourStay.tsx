"use client";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

export default function RateYourStay({ open, onClose }: ModalProps) {
  const [phone, setPhone] = useState("");

  const handleContinue = () => {
    if (!phone.trim()) {
      toast.error("Please enter your phone number");
      return;
    }
    toast.success("Continue clicked!");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div
            className="modal-bg p-[20px] sm:p-[40px] w-[90%] max-w-[630px]"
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
            <h2 className="modal-heading mb-8">Rate your Stay</h2>

            <div>
              <div className="flex justify-center mb-4">
                <div className="flex items-center gap-2">
                  <Image
                    className="w-[38px] h-[36px] "
                    src="/rating-star-gray.svg"
                    alt="img"
                    width={38}
                    height={36}
                  />
                  <Image
                    className="w-[38px] h-[36px] "
                    src="/rating-star-gray.svg"
                    alt="img"
                    width={38}
                    height={36}
                  />
                  <Image
                    className="w-[38px] h-[36px] "
                    src="/rating-star-gray.svg"
                    alt="img"
                    width={38}
                    height={36}
                  />
                  <Image
                    className="w-[38px] h-[36px] "
                    src="/rating-star-gray.svg"
                    alt="img"
                    width={38}
                    height={36}
                  />
                  <Image
                    className="w-[38px] h-[36px] "
                    src="/rating-star-gray.svg"
                    alt="img"
                    width={38}
                    height={36}
                  />
                </div>
              </div>

              <div className="form-group">
                <textarea
                  className="form-control"
                  placeholder="Write your experience here..."
                ></textarea>
              </div>
            </div>
            <div className="text-center mt-8">
              <button className="primary-btn min-w-[243px]">
                Submit Review
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
