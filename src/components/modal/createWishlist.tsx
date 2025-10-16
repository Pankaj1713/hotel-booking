"use client";
import Image from "next/image";
import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import CreateNewWishlistModal from "@/components/modal/createNewWishlist";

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
  const [showModal, CreateNewWhishlistShowModal] = useState(false);

  const handleContinue = () => {
    if (!phone.trim()) {
      toast.error("Please enter your phone number");
      return;
    }
    toast.success("Continue clicked!");
    onClose();
  };

  const handleCreateNewWishlistClick = () => {
    onClose(); // close the parent modal
    CreateNewWhishlistShowModal(true); // open new wishlist modal
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="modal-overlay" onClick={onClose}>
            <motion.div
              className="modal-bg w-[90%] max-w-[630px] overflow-hidden"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-[90vh] overflow-y-auto overflow-x-hidden pt-[20px] sm:pt-[40px] px-[20px] sm:px-[40px]">
                <h2 className="modal-heading mb-8">Create Wishlist</h2>
                <div className="grid grid-cols-1  sm:grid-cols-2 gap-5">
                  <div className="card cursor-pointer">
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
                  </div>
                  <div className="card cursor-pointer">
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
                  </div>
                  <div className="card cursor-pointer">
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
                  </div>
                </div>
                <div className="text-center mt-8 py-[20px] sm:py-[40px] mx-[-40px]  border-t-1 border-color-2 sticky bottom-0 bg-white">
                  <button
                    onClick={handleCreateNewWishlistClick}
                    className="primary-btn min-w-[253px]"
                  >
                    Create New Wishlist
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <CreateNewWishlistModal
        open={showModal}
        onClose={() => CreateNewWhishlistShowModal(false)}
      />
    </>
  );
}
