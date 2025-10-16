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

export default function LoginSignupModal({ open, onClose }: ModalProps) {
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
        <div
          className="modal-overlay"
          onClick={onClose}
        >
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
            <h2 className="modal-heading mb-3.5">Enter Password</h2>
            <p className="modal-subheading mb-7 max-w-[400px] light-text-color mx-auto font-light leading-6.5">Enter password for your registered email id <span className="font-semibold primary-text-color">johndoe123@gmail.com</span> </p>
            <div>
              <div className="form-group relative">
                <input
                  type="text"
                  placeholder="Password"
                  className="form-control padding-right"
                />
                <span className="absolute top-5 right-4"><Image src="/eye-dark-icon.svg" alt="Icon" width={18} height={15} /></span>
              </div>

            </div>
            <div className="text-center mt-8">
              <button
                onClick={handleContinue}
                className="primary-btn min-w-[243px]"
              >
                Login
              </button>
            </div>
            <div className="text-center mt-4">
              <a href="javascript://" className="font-medium text-base text-center mt-4 underline hover:no-underline">Forgot Password?</a>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
