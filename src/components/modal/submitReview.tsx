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

export default function SubmitReview({ open, onClose }: ModalProps) {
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

            <div>
              <div>
                <div className="flex justify-center">
                  <Image
                    src="/circle-filled-blue-check-icon.svg"
                    alt="Icon"
                    width={120}
                    height={120}
                  />
                </div>

                <div className="mt-10 text-center">
                  <h5 className="text-[24px] font-semibold mb-5">
                    Thanks for submitting your review
                  </h5>
                  <p className="light-text-color max-w-[540px] mx-auto leading-6">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Morbi vitae massa ac ante blandit tristique.
                  </p>
                </div>
                <div className="mt-7 text-center">
                  <a className="primary-btn min-w-[273px]" href="javascript://">
                    Explore Lebnon Rental
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
