"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import PhoneInput, { CountryData } from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { toast } from "sonner";
import Button from "../ui/Button";
import OtpModal from "./OtpModal";
import CreateAccountModal from "./CreateAccountModal";
import LoginSignupWithEmailModal from "./LoginSignupWithEmailModal";
import { postAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import {
  loginWithApple,
  // loginWithFacebook,
  loginWithGoogle,
} from "@/lib/Firebase/socialAuth";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/slices/authSlice";
import { socialLoginAPI } from "@/lib/Firebase/socialLoginAPI";
import { setCookie } from "cookies-next";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.92 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

const validationSchema = Yup.object({
  phone: Yup.string()
    .required("Please enter your phone number")
    .min(8, "Phone number must be at least 8 digits"),
});

export default function LoginSignupModal({ open, onClose }: ModalProps) {
  const [countryCode, setCountryCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [openOtp, setOpenOtp] = useState(false);
  const [openSignup, setOpenSignup] = useState(false);
  const [openEmailModal, setOpenEmailModal] = useState(false);

  // ✅ New State: Controls visibility of the Phone form locally
  const [showMainLogin, setShowMainLogin] = useState(true);

  const dispatch = useDispatch();

  // ✅ Reset visibility when modal is opened from outside
  useEffect(() => {
    if (open) {
      setShowMainLogin(true);
      setOpenEmailModal(false);
    }
  }, [open]);

  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    const dialCode = countryCode || "";
    const numberWithoutCode = values.phone.startsWith(dialCode)
      ? values.phone.slice(dialCode.length)
      : values.phone;

    const payload = {
      phoneNumber: numberWithoutCode,
      countryCode: dialCode,
      loginMethod: "phoneNumber",
    };

    try {
      const res = await postAPI(APIS.LOGIN, payload);

      if (res?.statusCode === 200) {
        const token: string | undefined = res?.value?.token;

        if (token) {
          const cookieOptions = {
            maxAge: 60 * 60 * 24 * 7,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax" as const,
            path: "/",
            domain:
              process.env.NODE_ENV === "production"
                ? ".lebanon-rental.com"
                : "localhost",
          };

          setCookie("userToken", token, cookieOptions);
          setCookie("phoneLoginData", JSON.stringify(res.data), cookieOptions);
          setCookie("loginMethod", "phoneNumber", cookieOptions);
        }

        setPhoneNumber(numberWithoutCode);
        setOpenOtp(true);
        // onClose(); // Keep main modal logic alive for OTP
        setShowMainLogin(false); // Hide login form, show OTP (OTP is separate modal though)
        onClose(); // Actually OTP is a separate modal in your code, so closing parent is fine here.
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCloseAll = () => {
    onClose();
    setOpenOtp(false);
    setOpenSignup(false);
  };

  return (
    <>
      {/* ✅ Main Login / Signup Modal */}
      <AnimatePresence>
        {/* Only show if 'open' is true AND 'showMainLogin' is true */}
        {open && showMainLogin && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]"
            onClick={handleCloseAll}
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
                onClick={handleCloseAll}
                className="absolute top-3 right-3 text-gray-700 text-2xl font-bold hover:text-gray-900 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                ×
              </button>

              <h2 className="modal-heading mb-8 text-center">
                Login / Sign Up
              </h2>

              {/* ✅ Phone Login Form */}
              <Formik
                initialValues={{ phone: "" }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ values, setFieldValue, errors, touched, isSubmitting }) => (
                  <Form>
                    <div className="form-group mt-4">
                      <PhoneInput
                        country={"la"}
                        value={values.phone}
                        onChange={(value: string, country: CountryData) => {
                          const dialCode = country?.dialCode || "";
                          setCountryCode(dialCode);
                          setFieldValue("phone", value);
                        }}
                        inputProps={{
                          name: "phone",
                          required: true,
                          autoFocus: true,
                        }}
                        containerClass="w-full"
                        inputClass="!w-full !h-[56px] !pl-[60px] !rounded-[9px] !border !border-color !text-base !text-gray-700 focus:!border-black !shadow-none"
                        buttonClass="!border-none !bg-transparent"
                      />

                      <div className="h-[22px] mt-1 overflow-hidden">
                        <AnimatePresence mode="wait" initial={false}>
                          {errors.phone && touched.phone && (
                            <motion.div
                              key={errors.phone}
                              initial={{ opacity: 0, y: -5 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -5 }}
                              transition={{ duration: 0.2 }}
                              className="text-red-500 text-sm"
                            >
                              {errors.phone}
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

              {/* Social Buttons */}
              <div className="space-y-2">
                {[
                  {
                    icon: "/mail-icon.svg",
                    text: "Continue with Email",
                    onClick: () => {
                      // ✅ FIX: Do NOT call onClose(). Just hide local UI and open Email modal.
                      setShowMainLogin(false);
                      setOpenEmailModal(true);
                    },
                  },
                  {
                    icon: "/g-icon.svg",
                    text: "Continue with Google",
                    onClick: async () => {
                      try {
                        const firebaseUser = await loginWithGoogle();
                        const apiRes = await socialLoginAPI(
                          firebaseUser,
                          "google"
                        );
                        const token = apiRes?.data?.token?.token;
                        dispatch(
                          setUser({
                            token: token,
                            user: apiRes?.data?.user,
                          })
                        );
                        setCookie("userToken", token);
                        toast.success("Logged in with Google!");
                        onClose();
                      } catch (err) {
                        toast.error("Google login failed!");
                      }
                    },
                  },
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
                      onClick={onClick}
                    >
                      <i className="w-[20px] text-center">
                        <Image src={icon} alt="Icon" width={20} height={20} />
                      </i>
                      <span>{text}</span>
                    </a>
                  </div>
                ))}
              </div>

              {/* Signup Link */}
              <div className="text-center mt-6">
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
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <OtpModal
        open={openOtp}
        onClose={() => setOpenOtp(false)}
        countryCode={countryCode}
        phoneNumber={phoneNumber}
      />

      <CreateAccountModal
        open={openSignup}
        onClose={() => setOpenSignup(false)}
        onLoginRedirect={() => {
          setOpenSignup(false);
          // If closing global signup, we re-open main login?
          // Since we called onClose() above, we might need to rely on parent opening it again
          // or we just call onClose() which closes everything.
          // Based on user request, if they are in Signup and click Login, they want Login.
          // Since this is the "Direct" signup flow, we can just unhide main logic?
          // But here we called onClose().
          // For now, leaving this as is since user said Scenario A works.
          onClose();
        }}
      />

      {/* ✅ Email Login Modal */}
      <LoginSignupWithEmailModal
        open={openEmailModal}
        onClose={() => {
          setOpenEmailModal(false);
          // ✅ FIX: When email modal closes, bring back Main Phone Login
          setShowMainLogin(true);
        }}
        onOpenPhoneModal={() => {
          setOpenEmailModal(false);
          // ✅ FIX: Explicitly bring back Main Phone Login
          setShowMainLogin(true);
        }}
      />
    </>
  );
}
