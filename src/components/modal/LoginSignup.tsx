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
import EnterPasswordModal from "./EnterPasswordModal";
import { postAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import { loginWithApple, loginWithGoogle } from "@/lib/Firebase/socialAuth";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/slices/authSlice";
import { socialLoginAPI } from "@/lib/Firebase/socialLoginAPI";
import { setCookie } from "cookies-next";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

const validationSchema = Yup.object({
  phone: Yup.string().required("Please enter your phone number"),
});

// ✅ Added PHONE_PASSWORD view state
type ViewState =
  | "MAIN"
  | "EMAIL"
  | "EMAIL_PASSWORD"
  | "PHONE_PASSWORD"
  | "SIGNUP";

export default function LoginSignupModal({ open, onClose }: ModalProps) {
  const [view, setView] = useState<ViewState>("MAIN");
  const [countryCode, setCountryCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailForPassword, setEmailForPassword] = useState("");
  const [openOtp, setOpenOtp] = useState(false);

  const dispatch = useDispatch();

  useEffect(() => {
    if (open) {
      setView("MAIN");
      setOpenOtp(false);
    }
  }, [open]);

  // --- Handlers ---

  const handlePhoneSubmit = async (values: any, { setSubmitting }: any) => {
    const dialCode = countryCode || "";
    // Remove dial code if user pasted it in the input to get pure number
    const numberWithoutCode = values.phone.startsWith(dialCode)
      ? values.phone.slice(dialCode.length)
      : values.phone;

    // ✅ 1. Verify Phone API Payload
    const payload = {
      phoneNumber: numberWithoutCode,
      countryCode: dialCode,
    };

    try {
      // ✅ 2. Hit Verify Phone API
      const res = await postAPI(APIS.VERIFY_PHONE, payload);

      if (res?.statusCode === 200) {
        // ✅ 3. Store data and Open Password Modal
        setPhoneNumber(numberWithoutCode);
        setCountryCode(dialCode);
        setView("PHONE_PASSWORD");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Verification failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocialLogin = async (method: "google" | "apple") => {
    try {
      const firebaseUser =
        method === "google" ? await loginWithGoogle() : await loginWithApple();
      const apiRes = await socialLoginAPI(firebaseUser, method);
      const token = apiRes?.data?.token?.token;
      dispatch(setUser({ token: token, user: apiRes?.data?.user }));
      setCookie("userToken", token);
      toast.success(
        `Logged in with ${method === "google" ? "Google" : "Apple"}!`
      );
      onClose();
    } catch (err) {
      toast.error(`${method === "google" ? "Google" : "Apple"} login failed!`);
    }
  };

  const renderMainView = () => (
    <motion.div
      key="MAIN"
      className="modal-bg relative p-[20px] sm:p-[40px] w-full max-w-[630px] rounded-[16px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
      variants={modalVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.2, ease: "easeInOut" }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-700 text-2xl font-bold hover:text-gray-900 cursor-pointer"
      >
        ×
      </button>

      <h2 className="modal-heading mb-8 text-center">Login / Sign Up</h2>

      <Formik
        initialValues={{ phone: "" }}
        validationSchema={validationSchema}
        onSubmit={handlePhoneSubmit}
      >
        {({ values, setFieldValue, errors, touched, isSubmitting }) => (
          <Form>
            <div className="form-group mt-4">
              <PhoneInput
                country={"lb"}
                enableSearch={true}
                value={values.phone}
                onChange={(value, country: CountryData) => {
                  setCountryCode(country?.dialCode || "");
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
                <AnimatePresence mode="wait">
                  {errors.phone && touched.phone && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-red-500 text-sm"
                    >
                      {errors.phone}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="text-center">
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? "Loading..." : "Continue"}
              </Button>
            </div>
          </Form>
        )}
      </Formik>

      <div className="flex items-center w-full my-6">
        <div className="flex-1 border-t border-color-2"></div>
        <span className="px-6 text-base font-light light-text-color">or</span>
        <div className="flex-1 border-t border-color-2"></div>
      </div>

      <div className="space-y-2">
        <div onClick={() => setView("EMAIL")}>
          <div className="flex items-center px-5 gap-2.5 h-[56px] rounded-[9px] border border-color transition-colors duration-300 hover:bg-gray-100 cursor-pointer">
            <i className="w-[20px] text-center">
              <Image src="/mail-icon.svg" alt="Icon" width={20} height={20} />
            </i>
            <span>Continue with Email</span>
          </div>
        </div>

        {/* Google */}
        <div onClick={() => handleSocialLogin("google")}>
          <div className="flex items-center px-5 gap-2.5 h-[56px] rounded-[9px] border border-color transition-colors duration-300 hover:bg-gray-100 cursor-pointer">
            <i className="w-[20px] text-center">
              <Image src="/g-icon.svg" alt="Icon" width={20} height={20} />
            </i>
            <span>Continue with Google</span>
          </div>
        </div>

        {/* Apple */}
        <div onClick={() => handleSocialLogin("apple")}>
          <div className="flex items-center px-5 gap-2.5 h-[56px] rounded-[9px] border border-color transition-colors duration-300 hover:bg-gray-100 cursor-pointer">
            <i className="w-[20px] text-center">
              <Image src="/apple-icon.svg" alt="Icon" width={20} height={20} />
            </i>
            <span>Continue with Apple</span>
          </div>
        </div>
      </div>

      <div className="text-center mt-6">
        <p className="text-base text-gray-600">
          Don’t have an account?{" "}
          <button
            onClick={() => setView("SIGNUP")}
            className="text-black font-semibold underline hover:no-underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </motion.div>
  );

  return (
    <>
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]"
            onClick={onClose}
          >
            <AnimatePresence mode="wait">
              {view === "MAIN" && renderMainView()}

              {view === "EMAIL" && (
                <LoginSignupWithEmailModal
                  key="EMAIL"
                  embedded={true}
                  open={true}
                  onClose={() => setView("MAIN")}
                  onOpenPhoneModal={() => setView("MAIN")}
                  onSuccess={(email) => {
                    setEmailForPassword(email);
                    setView("EMAIL_PASSWORD");
                  }}
                />
              )}

              {/* ✅ Password Modal for Email */}
              {view === "EMAIL_PASSWORD" && (
                <EnterPasswordModal
                  key="EMAIL_PASSWORD"
                  embedded={true}
                  open={true}
                  email={emailForPassword}
                  onClose={onClose}
                  onBack={() => setView("EMAIL")}
                />
              )}

              {/* ✅ Password Modal for Phone */}
              {view === "PHONE_PASSWORD" && (
                <EnterPasswordModal
                  key="PHONE_PASSWORD"
                  embedded={true}
                  open={true}
                  countryCode={countryCode}
                  phoneNumber={phoneNumber}
                  onClose={onClose}
                  onBack={() => setView("MAIN")}
                />
              )}

              {view === "SIGNUP" && (
                <CreateAccountModal
                  key="SIGNUP"
                  embedded={true}
                  open={true}
                  onClose={onClose}
                  onLoginRedirect={() => setView("MAIN")}
                />
              )}
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>

      <OtpModal
        open={openOtp}
        onClose={() => setOpenOtp(false)}
        countryCode={countryCode}
        phoneNumber={phoneNumber}
      />
    </>
  );
}
