"use client";
import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Button from "../ui/Button";
import PhoneInput, { CountryData } from "react-phone-input-2";
import { postAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import OtpModal from "./OtpModal";
import { setCookie } from "cookies-next";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  onLoginRedirect?: () => void;
}

interface SignupFormValues {
  name: string;
  phone: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const SignupSchema = Yup.object().shape({
  name: Yup.string().required("Please enter your name"),
  phone: Yup.string()
    .required("Please enter your phone number")
    .min(8, "Phone number must be at least 8 digits"),
  email: Yup.string()
    .required("Email is required")
    .test("valid-email", "Email is invalid", function (value) {
      if (!value) return false;
      if (value.length < 2) return true;
      return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value);
    }),
  password: Yup.string()
    .required("Please enter your password")
    .min(6, "Password must be at least 6 characters"),
  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

export default function CreateAccountModal({
  open,
  onClose,
  onLoginRedirect,
}: ModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [countryCode, setCountryCode] = useState("");
  const [openOtp, setOpenOtp] = useState(false);
  const [phoneData, setPhoneData] = useState({
    countryCode: "",
    phoneNumber: "",
  });

  const handleSubmit = async (
    values: SignupFormValues,
    { setSubmitting }: any
  ) => {
    // ... logic remains same
    const dialCode = countryCode || "";
    const numberWithoutCode = values.phone.startsWith(dialCode)
      ? values.phone.slice(dialCode.length)
      : values.phone;

    const payload = {
      name: values.name,
      email: values.email,
      password: values.password,
      phoneNumber: numberWithoutCode,
      countryCode: dialCode,
    };

    try {
      const res = await postAPI(APIS.SIGNUP, payload);

      if (res?.statusCode === 200) {
        toast.success("OTP sent successfully!");

        const token = res?.value?.token;

        if (token) {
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

        setPhoneData({
          countryCode: dialCode,
          phoneNumber: numberWithoutCode,
        });

        onClose();
        setOpenOtp(true);
      }
    } catch (error: any) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999] p-4"
            onClick={onClose}
          >
            <motion.div
              // ✅ Added max-h-[90vh] and overflow-y-auto to handle height issues
              className="modal-bg relative w-full max-w-[630px] rounded-[16px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.15)] max-h-[90vh] overflow-y-auto"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Added a wrapper div for padding to ensure scrollbar doesn't cut content */}
              <div className="py-[10px] px-[20px]">
                <h2 className="modal-heading mb-2">Create Account</h2>
                <div className="modal-subheading mb-2 max-w-[400px] light-text-color mx-auto text-center font-light leading-6.5">
                  Please enter your basic details to create account.
                </div>

                <Formik
                  initialValues={{
                    name: "",
                    phone: "",
                    email: "",
                    password: "",
                    confirmPassword: "",
                  }}
                  validationSchema={SignupSchema}
                  onSubmit={handleSubmit}
                >
                  {({
                    errors,
                    touched,
                    values,
                    setFieldValue,
                    isSubmitting,
                  }) => {
                    return (
                      <Form>
                        {/* Name */}
                        <div className="form-group mb-4">
                          <Field
                            type="text"
                            name="name"
                            placeholder="Name"
                            className={`form-control ${
                              errors.name && touched.name
                                ? "!border-red-500"
                                : ""
                            }`}
                          />
                          <div className="h-5 overflow-hidden">
                            <AnimatePresence mode="wait" initial={false}>
                              {errors.name && touched.name && (
                                <motion.div
                                  key={errors.name}
                                  initial={{ opacity: 0, y: -5 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -5 }}
                                  transition={{ duration: 0.2 }}
                                  className="text-red-500 text-sm"
                                >
                                  {errors.name}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>

                        {/* Phone */}
                        <div className="form-group mb-4">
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
                            }}
                            containerClass="w-full"
                            inputClass="!w-full !h-[56px] !pl-[60px] !rounded-[9px] !border !border-color !text-base !text-gray-700 focus:!border-black !shadow-none"
                            buttonClass="!border-none !bg-transparent"
                          />

                          <div className="h-5 overflow-hidden">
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

                        {/* Email */}
                        <div className="form-group mb-4">
                          <Field
                            type="text"
                            name="email"
                            placeholder="Email"
                            className={`form-control ${
                              errors.email && touched.email
                                ? "!border-red-500"
                                : ""
                            }`}
                          />
                          <div className="h-5 overflow-hidden">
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

                        {/* Password */}
                        <div className="form-group relative mb-4">
                          <Field
                            type={showPassword ? "text" : "password"}
                            name="password"
                            placeholder="Password"
                            className={`form-control padding-right ${
                              errors.password && touched.password
                                ? "!border-red-500"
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
                          <div className="h-5 overflow-hidden">
                            <AnimatePresence mode="wait" initial={false}>
                              {errors.password && touched.password && (
                                <motion.div
                                  key={errors.password}
                                  initial={{ opacity: 0, y: -5 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: -5 }}
                                  transition={{ duration: 0.2 }}
                                  className="text-red-500 text-sm"
                                >
                                  {errors.password}
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        </div>

                        {/* Confirm Password */}
                        <div className="form-group relative mb-4">
                          <Field
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            className={`form-control padding-right ${
                              errors.confirmPassword && touched.confirmPassword
                                ? "!border-red-500"
                                : ""
                            }`}
                          />
                          <span
                            className="absolute top-5 right-4 cursor-pointer"
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                          >
                            {showConfirmPassword ? (
                              <FiEyeOff className="text-[20px]" />
                            ) : (
                              <FiEye className="text-[20px]" />
                            )}
                          </span>
                          <div className="h-5 overflow-hidden">
                            <AnimatePresence mode="wait" initial={false}>
                              {errors.confirmPassword &&
                                touched.confirmPassword && (
                                  <motion.div
                                    key={errors.confirmPassword}
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -5 }}
                                    transition={{ duration: 0.2 }}
                                    className="text-red-500 text-sm"
                                  >
                                    {errors.confirmPassword}
                                  </motion.div>
                                )}
                            </AnimatePresence>
                          </div>
                        </div>

                        <div className="text-center mt-4">
                          <Button
                            type="submit"
                            variant="primary"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? "Creating..." : "Continue"}
                          </Button>
                        </div>
                        <div className="text-center mt-6">
                          <p className="text-base text-gray-600">
                            Already have an account?{" "}
                            <button
                              onClick={() => {
                                onClose();
                                onLoginRedirect?.();
                              }}
                              type="button"
                              className="text-black font-semibold underline hover:no-underline"
                            >
                              Login
                            </button>
                          </p>
                        </div>
                      </Form>
                    );
                  }}
                </Formik>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <OtpModal
        open={openOtp}
        onClose={() => {
          setOpenOtp(false);
          onClose();
        }}
        countryCode={phoneData.countryCode}
        phoneNumber={phoneData.phoneNumber}
      />
    </>
  );
}
