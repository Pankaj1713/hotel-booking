"use client";
import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Button from "../ui/Button";
import ResetPasswordModal from "./ResetPasswordModal";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  email?: string;
  onClose: () => void;
}

const PasswordSchema = Yup.object().shape({
  password: Yup.string()
    .required("Please enter your password")
    .min(6, "Password must be at least 6 characters"),
});

export default function EnterPasswordModal({
  open,
  email,
  onClose,
}: ModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const handleSubmit = (values: { password: string }) => {
    toast.success(`Logged in with ${email || "your account"}`);
    console.log("Payload:", { email, ...values });
    onClose();
  };

  // ✅ This ensures smooth transition: wait for fade-out before showing reset modal
  const handleForgotPassword = () => {
    setResetOpen(true);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {open &&
          !resetOpen && ( // ✅ hide EnterPasswordModal when reset modal opens
            <motion.div
              key="enter-password"
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={onClose}
            >
              <motion.div
                className="modal-bg relative p-[20px] sm:p-[40px] w-[90%] max-w-[630px] rounded-[16px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3, ease: "easeInOut" }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-3 right-3 text-gray-700 text-2xl font-bold hover:text-gray-900 transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  ×
                </button>

                <h2 className="modal-heading mb-3.5">Enter Password</h2>
                <p className="modal-subheading mb-7 max-w-[400px] light-text-color mx-auto font-light leading-6.5 text-center">
                  Enter password for your registered email id{" "}
                  <span className="font-semibold primary-text-color">
                    {email || "your email"}
                  </span>
                </p>

                <Formik
                  initialValues={{ password: "" }}
                  validationSchema={PasswordSchema}
                  onSubmit={handleSubmit}
                >
                  {({ errors, touched }) => (
                    <Form>
                      <div className="form-group relative">
                        <Field
                          type={showPassword ? "text" : "password"}
                          name="password"
                          placeholder="Password"
                          className={`form-control padding-right ${
                            errors.password && touched.password
                              ? "border-red-500"
                              : ""
                          }`}
                        />
                        <span
                          className="absolute top-5 right-4 cursor-pointer"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? (
                            <FiEyeOff className="text-[20px]" />
                          ) : (
                            <FiEye className="text-[20px]" />
                          )}
                        </span>

                        {/* Error */}
                        <div className="h-[22px] mt-1 overflow-hidden">
                          <AnimatePresence mode="wait" initial={false}>
                            {errors.password && touched.password && (
                              <motion.div
                                key={errors.password}
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                transition={{
                                  duration: 0.2,
                                  ease: "easeInOut",
                                }}
                                className="text-red-500 text-sm"
                              >
                                {errors.password}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      <div className="text-center">
                        <Button type="submit" variant="primary">
                          Login
                        </Button>
                      </div>

                      <div className="text-center mt-4">
                        <a
                          href="javascript://"
                          className="font-medium text-base underline hover:no-underline"
                          onClick={handleForgotPassword}
                        >
                          Forgot Password?
                        </a>
                      </div>
                    </Form>
                  )}
                </Formik>
              </motion.div>
            </motion.div>
          )}
      </AnimatePresence>

      {/* ✅ Reset Password Modal */}
      <ResetPasswordModal
        open={resetOpen}
        onClose={() => {
          setResetOpen(false);
          onClose(); // close both modals cleanly
        }}
      />
    </>
  );
}
