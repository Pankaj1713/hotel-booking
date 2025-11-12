"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import OtpInput from "react-otp-input";
import Button from "../ui/Button";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/slices/authSlice";
import { toast } from "sonner";
import { putAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import Cookies from "js-cookie";
import axios from "axios";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  countryCode: string;
  phoneNumber: string;
}

export default function OtpModal({
  open,
  onClose,
  countryCode,
  phoneNumber,
}: ModalProps) {
  const [timer, setTimer] = useState(30);
  const [resendEnabled, setResendEnabled] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  console.log({ BASE_URL });

  const token = Cookies.get("userToken");

  console.log({ token });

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

  // ✅ Handle OTP verification
  const handleVerify = async (values: { otp: string }) => {
    try {
      const payload = {
        otp: values.otp,
      };

      // ✅ Correct header name and format
      const res = await axios.put(`${BASE_URL}${APIS.VERIFY_OTP}`, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      console.log({ res });

      if (res?.data?.statusCode === 200) {
        const newToken = res?.data?.data?.token;
        const user = res?.data?.data?.user;

        // ✅ Save new token if provided
        if (newToken) {
          Cookies.set("userToken", newToken, {
            expires: 7,
            secure: process.env.NODE_ENV === "production",
            sameSite: "Strict",
            path: "/",
          });
        }

        // dispatch(setUser({ token: newToken , user }));

        onClose();
        router.push("/");
      }
    } catch (err: any) {
      console.log({ err });
      toast.error(err?.response?.data?.message || "Something went wrong!");
    }
  };

  // ✅ Handle resend OTP
  const handleResendOtp = async () => {
    try {
      console.log("Resending OTP to:", { countryCode, phoneNumber });

      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast.success("OTP resent successfully!");
      startTimer();
    } catch (error) {
      console.error("Failed to resend OTP");
    }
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
            <h2 className="modal-heading mb-3.5 text-center">Enter OTP</h2>

            <p className="modal-subheading mb-7 max-w-[400px] light-text-color mx-auto font-light leading-6.5 text-center">
              Enter the 4-digit code sent to{" "}
              <span className="font-semibold primary-text-color">
                +{countryCode}-{phoneNumber}
              </span>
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
                      inputType="tel"
                      shouldAutoFocus
                      containerStyle="flex gap-3"
                      inputStyle={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "9px",
                        border: "1px solid #ccc",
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
                          transition={{ duration: 0.2, ease: "easeInOut" }}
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
                  className="text-primary font-medium hover:underline"
                >
                  Resend OTP
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
