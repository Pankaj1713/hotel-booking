"use client";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import { useState } from "react";
import Button from "../ui/Button";
import CreateAccountModal from "./CreateAccountModal";
import { postAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import { loginWithApple, loginWithGoogle } from "@/lib/Firebase/socialAuth";
import { socialLoginAPI } from "@/lib/Firebase/socialLoginAPI";
import { setUser } from "@/store/slices/authSlice";
import { useDispatch } from "react-redux";

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  onOpenPhoneModal?: () => void;
  onSuccess?: (email: string) => void;
  embedded?: boolean;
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
  onSuccess,
  embedded = false,
}: ModalProps) {
  const [openSignup, setOpenSignup] = useState(false);
  const dispatch = useDispatch();

  const handleSubmit = async (
    values: { email: string },
    { setSubmitting }: any
  ) => {
    try {
      const res = await postAPI(APIS.VERIFY_EMAIL, { email: values.email });
      if (res?.data?.isVerifyPhone === false) {
        toast.error("Email is not verified");
        return;
      }
      if (res?.data?.isVerifyMail) {
        setSubmitting(false);
        if (onSuccess) {
          onSuccess(values.email);
        } else {
          onClose();
        }
      }
    } catch (error: any) {
      console.error(error);
      setSubmitting(false);
    }
  };

  const handleSocialLogin = async (method: "google" | "apple") => {
    try {
      const firebaseUser =
        method === "google" ? await loginWithGoogle() : await loginWithApple();
      const apiRes = await socialLoginAPI(firebaseUser, method);
      dispatch(
        setUser({
          token: apiRes?.data?.token?.token,
          user: apiRes?.data?.user,
        })
      );
      toast.success(
        `Logged in with ${method === "google" ? "Google" : "Apple"}!`
      );
      onClose();
    } catch (err) {
      toast.error(`${method === "google" ? "Google" : "Apple"} login failed!`);
    }
  };

  const ModalContent = (
    <motion.div
      className="modal-bg p-[20px] sm:p-[40px] w-full max-w-[630px] bg-white rounded-[16px] relative shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
      variants={modalVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.2, ease: "easeInOut" }}
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-700 text-2xl font-bold hover:text-gray-900 transition-colors"
      >
        ×
      </button>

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
              <Button type="submit" variant="primary" disabled={isSubmitting}>
                {isSubmitting ? "Loading..." : "Continue"}
              </Button>
            </div>
          </Form>
        )}
      </Formik>

      {/* Divider */}
      <div className="flex items-center w-full my-6">
        <div className="flex-1 border-t border-color-2"></div>
        <span className="px-6 text-base font-light light-text-color">or</span>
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
            onClick: () => handleSocialLogin("google"),
          },
          {
            icon: "/apple-icon.svg",
            text: "Continue with Apple",
            onClick: () => handleSocialLogin("apple"),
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

      <div className="text-center mt-6">
        <p className="text-base text-gray-600">
          Don’t have an account?{" "}
          <button
            onClick={() => {
              if (embedded) {
                setOpenSignup(true);
              } else {
                onClose();
                setOpenSignup(true);
              }
            }}
            className="text-black font-semibold underline hover:no-underline"
          >
            Sign up
          </button>
        </p>
      </div>
    </motion.div>
  );

  if (embedded) {
    return (
      <>
        {ModalContent}
        <CreateAccountModal
          open={openSignup}
          onClose={() => setOpenSignup(false)}
          onLoginRedirect={() => {
            setOpenSignup(false);
            if (onOpenPhoneModal) onOpenPhoneModal();
          }}
        />
      </>
    );
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <div className="modal-overlay" onClick={onClose}>
            {ModalContent}
          </div>
        )}
      </AnimatePresence>
      <CreateAccountModal
        open={openSignup}
        onClose={() => setOpenSignup(false)}
        onLoginRedirect={() => {
          setOpenSignup(false);
          if (onOpenPhoneModal) onOpenPhoneModal();
        }}
      />
    </>
  );
}
