"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import { useState } from "react";
import Button from "../ui/Button";
import ResetPasswordModal from "./ResetPasswordModal";
import CreateAccountModal from "./CreateAccountModal";
import { postAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import {
  loginWithApple,
  // loginWithFacebook,
  loginWithGoogle,
} from "@/lib/Firebase/socialAuth";
import { socialLoginAPI } from "@/lib/Firebase/socialLoginAPI";
import { setUser } from "@/store/slices/authSlice";
import { useDispatch } from "react-redux";
import EnterPasswordModal from "./EnterPasswordModal";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  onOpenPhoneModal?: () => void;
}

const EmailSchema = Yup.object().shape({
  email: Yup.string()
    .required("Email is required")
    .test("valid-email", "Email is invalid", function (value) {
      if (!value) return false;
      if (value.length < 2) return true;
      return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
    }),
});

export default function LoginSignupWithEmailModal({
  open,
  onClose,
  onOpenPhoneModal,
}: ModalProps) {
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [openSignup, setOpenSignup] = useState(false);
  const [enteredEmail, setEnteredEmail] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = async (
    values: { email: string },
    { setSubmitting }: any
  ) => {
    try {
      const res = await postAPI(APIS.VERIFY_EMAIL, { email: values.email });
      if (res?.data?.isVerifyMail) {
        setEnteredEmail(values.email);
        setSubmitting(false);
        onClose();
        setTimeout(() => setIsPasswordModalOpen(true), 200);
      }
    } catch (error: any) {
      console.error(error);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="modal-overlay" onClick={onClose}>
            <motion.div
              className="modal-bg p-[20px] sm:p-[40px] w-[90%] max-w-[630px]"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="modal-heading mb-8">Login / Sign Up</h2>

              <Formik
                initialValues={{ email: "" }}
                validationSchema={EmailSchema}
                onSubmit={handleSubmit}
              >
                {({ errors, touched, isSubmitting }) => (
                  <Form>
                    <div className="form-group">
                      <Field
                        type="text"
                        name="email"
                        placeholder="Email id"
                        className={`form-control ${
                          errors.email && touched.email ? "!border-red-500" : ""
                        }`}
                      />
                      <div className="h-[22px] mt-1 overflow-hidden">
                        <AnimatePresence mode="wait" initial={false}>
                          {errors.email && touched.email && (
                            <motion.div
                              key={errors.email}
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              transition={{ duration: 0.2, ease: "easeInOut" }}
                              className="text-red-500 text-sm"
                            >
                              {errors.email}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div className="text-center">
                      <Button
                        type="submit"
                        variant="primary"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Loading..." : "Continue"}
                      </Button>
                    </div>
                  </Form>
                )}
              </Formik>

              {/* Divider */}
              <div className="flex items-center w-full my-6">
                <div className="flex-1 border-t border-color-2"></div>
                <span className="px-6 text-base font-light light-text-color">
                  or
                </span>
                <div className="flex-1 border-t border-color-2"></div>
              </div>

              {/* Social Logins */}
              <div className="space-y-2">
                {[
                  {
                    icon: "/ph-icon.svg",
                    text: "Continue with Phone no.",
                    onClick: onOpenPhoneModal || onClose,
                  },
                  {
                    icon: "/g-icon.svg",
                    text: "Continue with Google",
                    onClick: async () => {
                      try {
                        // 1️⃣ Firebase login
                        const firebaseUser = await loginWithGoogle();

                        // 2️⃣ Hit your API
                        const apiRes = await socialLoginAPI(
                          firebaseUser,
                          "google"
                        );
                        dispatch(
                          setUser({
                            token: apiRes?.data?.token?.token,
                            user: apiRes?.data?.user,
                          })
                        );
                        toast.success("Logged in with Google!");
                        onClose();
                      } catch (err) {
                        toast.error("Google login failed!");
                      }
                    },
                  },

                  // {
                  //   icon: "/fb-icon.svg",
                  //   text: "Continue with Facebook",
                  //   onClick: async () => {
                  //     try {
                  //       const firebaseUser = await loginWithFacebook();
                  //       const apiRes = await socialLoginAPI(
                  //         firebaseUser,
                  //         "facebook"
                  //       );

                  //       dispatch(
                  //         setUser({
                  //           token: apiRes?.data?.token?.token,
                  //           user: apiRes?.data?.user,
                  //         })
                  //       );
                  //       toast.success("Logged in with Facebook!");
                  //       onClose();
                  //     } catch (err) {
                  //       toast.error("Facebook login failed!");
                  //     }
                  //   },
                  // },

                  {
                    icon: "/apple-icon.svg",
                    text: "Continue with Apple",
                    onClick: async () => {
                      try {
                        const firebaseUser = await loginWithApple();
                        const apiRes = await socialLoginAPI(
                          firebaseUser,
                          "apple"
                        );

                        dispatch(
                          setUser({
                            token: apiRes?.data?.token?.token,
                            user: apiRes?.data?.user,
                          })
                        );
                        toast.success("Logged in with Apple!");
                        onClose();
                      } catch (err) {
                        toast.error("Apple login failed!");
                      }
                    },
                  },
                ].map(({ icon, text, onClick }, idx) => (
                  <div key={idx}>
                    <a
                      className="flex items-center px-5 gap-2.5 h-[56px] rounded-[9px] border border-color transition-colors duration-300 hover:bg-gray-100"
                      href="javascript://"
                      onClick={(e) => {
                        e.preventDefault();
                        onClick();
                      }}
                    >
                      <i className="w-[20px] text-center">
                        <Image src={icon} alt="Icon" width={20} height={20} />
                      </i>
                      <span>{text}</span>
                    </a>
                  </div>
                ))}
              </div>

              {/* Sign up link */}
              {/* <div className="text-center mt-6">
                <p className="text-base text-gray-600">
                  Don’t have an account?{" "}
                  <button
                    onClick={() => {
                      onClose();
                      setOpenSignup(true);
                    }}
                    className="text-black font-semibold underline hover:no-underline"
                  >
                    Sign up
                  </button>
                </p>
              </div> */}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ✅ Enter Password Modal */}
      <EnterPasswordModal
        open={isPasswordModalOpen}
        email={enteredEmail}
        onClose={() => setIsPasswordModalOpen(false)}
      />

      {/* Forgot Password Modal */}
      <ResetPasswordModal
        open={false}
        onClose={() => setIsPasswordModalOpen(false)}
      />

      {/* Create Account Modal */}
      <CreateAccountModal
        open={openSignup}
        onClose={() => setOpenSignup(false)}
        onLoginRedirect={() => {
          setOpenSignup(false);
          onClose();
        }}
      />
    </>
  );
}
