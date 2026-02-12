"use client";
import { useState } from "react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Button from "../ui/Button";
import ResetPasswordModal from "./ResetPasswordModal";
import { postAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/slices/authSlice";
import { setCookie } from "cookies-next";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  email?: string;
  countryCode?: string;
  phoneNumber?: string;
  embedded?: boolean;
}

const PasswordSchema = Yup.object().shape({
  password: Yup.string().required("Please enter your password"),
});

export default function EnterPasswordModal({
  open,
  onClose,
  email,
  countryCode,
  phoneNumber,
  embedded = false,
}: ModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const dispatch = useDispatch();

  const handleSubmit = async (
    values: { password: string },
    { setSubmitting }: any
  ) => {
    let payload;

    // ✅ Logic: Check if it is Phone Login or Email Login
    if (phoneNumber && countryCode) {
      payload = {
        phoneNumber: phoneNumber,
        countryCode: countryCode,
        password: values.password,
        loginMethod: "phoneNumber",
      };
    } else {
      payload = {
        email: email,
        password: values.password,
        loginMethod: "email",
      };
    }

    try {
      const res = await postAPI(APIS.LOGIN, payload);

      if (res?.statusCode === 200) {
        toast.success("Login successful!");
        const token = res?.value?.token;
        const user = res?.data?.user || res?.data; // Handle different API response structures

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
          dispatch(setUser({ token, user }));
        }

        onClose();
      } else {
        toast.error(res?.message || "Invalid credentials");
      }
    } catch (error: any) {
      console.error(error);
      toast.error(error?.response?.data?.message || "Login failed");
    } finally {
      setSubmitting(false);
    }
  };

  // ✅ Content Component (Reused for both Embedded and Standalone)
  const ModalContent = () => (
    <motion.div
      className="modal-bg relative p-[20px] sm:p-[40px] w-full max-w-[630px] rounded-[16px] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
      variants={modalVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.2, ease: "easeInOut" }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Show Close Button ONLY if NOT embedded (Parent handles close otherwise) */}
      {!embedded && (
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-700 text-2xl font-bold hover:text-gray-900 cursor-pointer"
        >
          ×
        </button>
      )}

      <h2 className="modal-heading mb-3.5">Enter Password</h2>
      <p className="modal-subheading mb-7 text-center">
        Enter password for{" "}
        <span className="font-semibold text-primary">
          {phoneNumber ? `${countryCode} ${phoneNumber}` : email}
        </span>
      </p>

      <Formik
        initialValues={{ password: "" }}
        validationSchema={PasswordSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched, isSubmitting }) => (
          <Form>
            <div className="form-group relative mb-4">
              <Field
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                className={`form-control padding-right ${
                  errors.password && touched.password ? "!border-red-500" : ""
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

              <div className="h-[22px] mt-1 overflow-hidden">
                <AnimatePresence mode="wait">
                  {errors.password && touched.password && (
                    <motion.div
                      key="error"
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-red-500 text-sm"
                    >
                      {errors.password}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="text-center mt-4">
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? "Logging in..." : "Login"}
              </Button>
            </div>

            <div className="text-center mt-6">
              <button
                type="button"
                className="font-medium text-base underline hover:no-underline text-gray-600 hover:text-black"
                onClick={() => setResetOpen(true)}
              >
                Forgot Password?
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </motion.div>
  );

  return (
    <>
      <AnimatePresence mode="wait">
        {open &&
          !resetOpen &&
          // ✅ If embedded, render just content. If not, render backdrop + content.
          (embedded ? (
            <ModalContent key="content-embedded" />
          ) : (
            <div
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]"
              onClick={onClose}
            >
              <ModalContent key="content-standalone" />
            </div>
          ))}
      </AnimatePresence>

      {/* ✅ Reset Password Modal (Always opens on top) */}
      <ResetPasswordModal
        open={resetOpen}
        onClose={() => {
          setResetOpen(false);
          // Optional: If you want closing reset modal to close everything:
          // onClose();
        }}
      />
    </>
  );
}
