"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form, Field, FormikHelpers } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import { FiEye, FiEyeOff } from "react-icons/fi";
import Button from "../ui/Button";
import { deleteCookie, getCookie } from "cookies-next";
import { BASE_URL } from "@/api/client";
import { APIS } from "@/api/endPoints";
import axios from "axios";
import { useRouter } from "next/navigation";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.9 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
}

// ✅ Form Values Interface
interface ResetPasswordValues {
  password: "";
  confirmPassword: "";
}

// ✅ Yup Validation Schema
const ResetPasswordSchema = Yup.object().shape({
  password: Yup.string()
    .required("Please enter a new password")
    .min(6, "Password must be at least 6 characters"),
  confirmPassword: Yup.string()
    .required("Please confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});

export default function ResetPasswordModal({ open, onClose }: ModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const token = getCookie("userToken") as string | undefined;
  const router = useRouter();

  const handleSubmit = async (
    values: ResetPasswordValues,
    { setSubmitting }: FormikHelpers<ResetPasswordValues>
  ) => {
    try {
      const res = await axios.post(
        `${BASE_URL}${APIS.FORGOT_PASSWORD}`,
        { newPassword: values.confirmPassword },
        {
          headers: {
            Authorization: token ? `Bearer ${token}` : "",
            "Content-Type": "application/json",
          },
        }
      );

      if (res?.data?.statusCode === 200) {
        deleteCookie("userToken", { path: "/" });
        onClose();
        toast.success("Password updated successfully!");
        router.push("/");
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Failed to update password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-[9999]"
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
            <h2 className="modal-heading mb-3.5">Reset Password</h2>
            <p className="modal-subheading mb-7 max-w-[400px] light-text-color mx-auto font-light leading-6.5 text-center">
              Enter a secure and strong password.
            </p>

            <Formik
              initialValues={
                { password: "", confirmPassword: "" } as ResetPasswordValues
              }
              validationSchema={ResetPasswordSchema}
              onSubmit={handleSubmit}
            >
              {({ errors, touched, isSubmitting }) => (
                <Form>
                  {/* New Password */}
                  <div className="form-group relative mb-4">
                    <Field
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="New password"
                      // ✅ Added '!' to border-red-500 to force override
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

                    {/* Error message */}
                    <div className="h-[22px] mt-1 overflow-hidden">
                      <AnimatePresence mode="wait" initial={false}>
                        {errors.password && touched.password && (
                          <motion.div
                            key={errors.password}
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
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
                      placeholder="Confirm password"
                      // ✅ Added '!' to border-red-500 to force override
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

                    {/* Error message */}
                    <div className="h-[22px] mt-1 overflow-hidden">
                      <AnimatePresence mode="wait" initial={false}>
                        {errors.confirmPassword && touched.confirmPassword && (
                          <motion.div
                            key={errors.confirmPassword}
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.2, ease: "easeInOut" }}
                            className="text-red-500 text-sm"
                          >
                            {errors.confirmPassword}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  {/* Update Button */}
                  <div className="text-center mt-8">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Updating..." : "Update Password"}
                    </Button>
                  </div>
                </Form>
              )}
            </Formik>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
