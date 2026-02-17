"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import OtpInput from "react-otp-input";
import Button from "../ui/Button";
import { toast } from "sonner";
import { APIS } from "@/api/endPoints";
import axios from "axios";
import { getCookie, setCookie } from "cookies-next";
import { BASE_URL } from "@/api/client";
import ResetPasswordModal from "./ResetPasswordModal";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  onBack?: () => void; // ✅ Added this prop
  countryCode?: string;
  phoneNumber?: string;
  email?: string;
}

export default function EmailOtpModal({
  open,
  onClose,
  onBack,
  countryCode,
  phoneNumber,
  email,
}: ModalProps) {
  const [timer, setTimer] = useState(30);
  const [resendEnabled, setResendEnabled] = useState(false);
  const [resending, setResending] = useState(false);
  const [openResetModal, setOpenResetModal] = useState(false);

  const token = getCookie("userToken") as string | undefined;
  const isEmailMode = !!email;

  const startTimer = () => {
    setTimer(30);
    setResendEnabled(false);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setResendEnabled(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (open) startTimer();
  }, [open]);

  const validationSchema = Yup.object({
    otp: Yup.string()
      .length(4, "OTP must be 4 digits")
      .required("Please enter the OTP"),
  });

  const handleVerify = async (values: { otp: string }) => {
    try {
      const res = await axios.put(
        `${BASE_URL}${APIS.VERIFY_OTP}`,
        { otp: values.otp },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "application/json",
          },
        }
      );

      if (res?.data?.statusCode === 200) {
        const newToken = res?.data?.data?.token;

        if (newToken) {
          setCookie("userToken", newToken, {
            maxAge: 60 * 60 * 24 * 7,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            domain:
              process.env.NODE_ENV === "production"
                ? ".lebanon-rental.com"
                : "localhost",
          });
        }
        // Don't call onClose() here, just switch to Reset Modal
        // We only close this modal visually by rendering ResetPasswordModal
        setOpenResetModal(true);
        toast.success("Verified successfully!");
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Invalid OTP");
    }
  };

  const handleResendOtp = async () => {
    try {
      setResending(true);
      const payload = isEmailMode ? { email } : { countryCode, phoneNumber };
      const res = await axios.post(`${BASE_URL}${APIS.RESEND_OTP}`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (res?.data?.statusCode === 200) {
        toast.success("OTP resent successfully!");
        startTimer();
      }
    } catch (err: any) {
      console.error(err);
      toast.error("Failed to resend OTP");
    } finally {
      setResending(false);
    }
  };

  // ✅ Wrapper to handle closing behavior
  // If openResetModal is true, we hide this modal content but keep the component mounted
  // so ResetPasswordModal can render.
  const showContent = open && !openResetModal;

  return (
    <>
      <AnimatePresence>
        {showContent && (
          <div className="modal-overlay" onClick={onClose}>
            <motion.div
              className="modal-bg p-[20px] sm:p-[40px] w-[90%] max-w-[630px]"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                // ✅ Use onBack if available to go back to email, otherwise close all
                onClick={onBack || onClose}
                className="absolute top-3 right-3 text-gray-700 text-2xl font-bold hover:text-gray-900 transition-colors cursor-pointer"
              >
                ×
              </button>

              <h2 className="modal-heading mb-3.5 text-center">Enter OTP</h2>

              <p className="modal-subheading mb-7 max-w-[400px] light-text-color mx-auto font-light leading-6.5 text-center">
                {isEmailMode ? (
                  <>
                    Enter the 4 digit code sent on your registered email id{" "}
                    <span className="font-semibold primary-text-color">
                      {email}
                    </span>
                  </>
                ) : (
                  <>
                    Enter the 4-digit code sent to{" "}
                    <span className="font-semibold primary-text-color">
                      +{countryCode}-{phoneNumber}
                    </span>
                  </>
                )}
              </p>

              <Formik
                initialValues={{ otp: "" }}
                validationSchema={validationSchema}
                onSubmit={handleVerify}
              >
                {({ values, setFieldValue, errors, touched, isSubmitting }) => (
                  <Form>
                    <div className="flex justify-center mb-3">
                      <OtpInput
                        value={values.otp}
                        onChange={(otp) => setFieldValue("otp", otp)}
                        numInputs={4}
                        inputType={isEmailMode ? "text" : "tel"}
                        shouldAutoFocus
                        containerStyle="flex gap-3"
                        inputStyle={{
                          width: "56px",
                          height: "56px",
                          borderRadius: "9px",
                          border:
                            errors.otp && touched.otp
                              ? "1px solid red"
                              : "1px solid #ccc",
                          textAlign: "center",
                          fontSize: "20px",
                          outline: "none",
                        }}
                        renderInput={(props) => <input {...props} />}
                      />
                    </div>
                    <div className="h-[20px] my-1 overflow-hidden text-center">
                      <AnimatePresence mode="wait" initial={false}>
                        {errors.otp && touched.otp && (
                          <motion.div
                            key={errors.otp}
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="text-red-500 text-sm"
                          >
                            {errors.otp}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="text-center">
                      <Button
                        type="submit"
                        variant="primary"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Verifying..." : "Verify OTP"}
                      </Button>
                    </div>
                  </Form>
                )}
              </Formik>

              <div className="text-center mt-5">
                {!resendEnabled ? (
                  <p className="font-light text-base">
                    Resend in{" "}
                    <span className="font-medium">
                      00:{timer < 10 ? `0${timer}` : timer}
                    </span>
                  </p>
                ) : (
                  <button
                    onClick={handleResendOtp}
                    disabled={resending}
                    className={`text-primary font-medium hover:underline transition ${
                      resending ? "opacity-60 cursor-not-allowed" : ""
                    }`}
                  >
                    {resending ? "Resending..." : "Resend OTP"}
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reset Password Modal renders on top when activated */}
      <ResetPasswordModal
        open={openResetModal}
        onClose={() => {
          setOpenResetModal(false);
          onClose(); // Close parent flow completely on success/close of reset
        }}
      />
    </>
  );
}
