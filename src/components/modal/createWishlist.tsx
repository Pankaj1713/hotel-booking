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
            className="modal-bg w-[90%] max-w-[630px]"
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
            <h2 className="modal-heading mb-8">Create Wishlist</h2>
            <div className="grid grid-cols-1  sm:grid-cols-2 gap-5">
              <div className="card cursor-pointer">
                <div>
                  <Image className="rounded-[16px] w-full h-[197px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
                </div>
                <h4 className="text-[20px] font-semibold mt-3">Beirut</h4>
                <p className="text-sm light-text-color mt-2">4 saved</p>
              </div>
              <div className="card cursor-pointer">
                <div>
                  <Image className="rounded-[16px] w-full h-[197px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
                </div>
                <h4 className="text-[20px] font-semibold mt-3">Beirut</h4>
                <p className="text-sm light-text-color mt-2">4 saved</p>
              </div>
              <div className="card cursor-pointer">
                <div>
                  <Image className="rounded-[16px] w-full h-[197px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
                </div>
                <h4 className="text-[20px] font-semibold mt-3">Beirut</h4>
                <p className="text-sm light-text-color mt-2">4 saved</p>
              </div>
            </div>
            <div className="text-center mt-8 pt-9 border-t-1 border-color-2 mx-[-40px]">
              <button
                 onClick={onClose}
                className="primary-btn min-w-[253px]"
              >
                Create New Wishlist
              </button>
            </div>




          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
