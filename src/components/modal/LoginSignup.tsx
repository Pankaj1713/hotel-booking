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
            <h2 className="modal-heading mb-8">Login / Sign Up</h2>

            <div className="form-group">
              <select className="form-control select-control">
                <option>One</option>
                <option>Two</option>
                <option>Three</option>
              </select>
            </div>
            <div className="form-group">
              <input
                type="text"
                placeholder="Phone no."
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="form-control"
              />
            </div>
            <div className="text-center mt-8">
              <Button
                onClick={handleContinue}
                variant="primary"
              >
                Continue
              </Button>
            </div>
            <div className="flex items-center w-full my-6">
              <div className="flex-1 border-t border-color-2"></div>
              <span className="px-6 text-base font-light light-text-color">
                or
              </span>
              <div className="flex-1 border-t border-color-2"></div>
            </div>

            <div className="space-y-2">
              <div>
                <a
                  className="flex items-center px-5 gap-2.5 h-[56px] rounded-[9px] border border-color transition-colors duration-300 hover:bg-gray-100"
                  href="javascript://"
                >
                  <i className="w-[20px] text-center">
                    <Image
                      src="/mail-icon.svg"
                      alt="Icon"
                      width={18}
                      height={15}
                    />
                  </i>{" "}
                  <span>Continue with Email</span>
                </a>
              </div>
              <div>
                <a
                  className="flex items-center px-5 gap-2.5 h-[56px] rounded-[9px] border border-color transition-colors duration-300 hover:bg-gray-100"
                  href="javascript://"
                >
                  <i className="w-[20px] text-center">
                    <Image
                      src="/g-icon.svg"
                      alt="Icon"
                      width={20}
                      height={20}
                    />
                  </i>{" "}
                  <span>Continue with Google</span>
                </a>
              </div>
              <div>
                <a
                  className="flex items-center px-5 gap-2.5 h-[56px] rounded-[9px] border border-color transition-colors duration-300 hover:bg-gray-100"
                  href="javascript://"
                >
                  <i className="w-[20px] text-center">
                    <Image
                      src="/fb-icon.svg"
                      alt="Icon"
                      width={11}
                      height={20}
                    />
                  </i>{" "}
                  <span>Continue with Facebook</span>
                </a>
              </div>
              <div>
                <a
                  className="flex items-center px-5 gap-2.5 h-[56px] rounded-[9px] border border-color transition-colors duration-300 hover:bg-gray-100"
                  href="javascript://"
                >
                  <i className="w-[20px] text-center">
                    <Image
                      src="/apple-icon.svg"
                      alt="Icon"
                      width={18}
                      height={15}
                    />
                  </i>{" "}
                  <span>Continue with Apple</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
