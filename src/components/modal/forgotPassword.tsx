"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import Button from "../ui/Button";
import { postAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import OtpModal from "./OtpModal"; // Import the updated OTP Modal
import EmailOtpModal from "./EmailOtpModal";
import { setCookie } from "cookies-next";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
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

export default function ForgotPassword({ open, onClose }: ModalProps) {
  const [showOtp, setShowOtp] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    try {
      const res = await postAPI(APIS.FORGOT_PASSWORD_REQUEST, {
        email: values.email,
      });
      const token = res?.data?.token;

      if (token) {
        setSubmittedEmail(values.email);
        setShowOtp(true);
        setCookie("userToken", token, {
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
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && !showOtp && (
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
                onClick={onClose}
                className="absolute top-3 right-3 text-gray-700 text-2xl font-bold hover:text-gray-900 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                ×
              </button>
              <h2 className="modal-heading mb-3.5">Forgot Password</h2>
              <p className="modal-subheading mb-7 max-w-[400px] light-text-color mx-auto font-light leading-6.5 text-center">
                Enter your registered email id.
              </p>
              <Formik
                initialValues={{ email: "" }}
                validationSchema={EmailSchema}
                onSubmit={handleSubmit}
              >
                {({ errors, touched, isSubmitting }) => (
                  <Form>
                    <div className="form-group mb-6">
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
                              transition={{ duration: 0.2 }}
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
                        {isSubmitting ? "Loading..." : "Submit"}
                      </Button>
                    </div>
                  </Form>
                )}
              </Formik>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <EmailOtpModal
        open={showOtp}
        onClose={() => {
          setShowOtp(false);
          onClose(); // Close the whole flow
        }}
        email={submittedEmail} // Pass Email
      />
    </>
  );
}
