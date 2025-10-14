"use client";
import { useState } from "react";
import Image from "next/image";
import LoginSignupModal from "@/components/modal/LoginSignup";
import LoginSignupModalTwo from "@/components/modal/LoginSignupTwo";
import CreateAcModal from "@/components/modal/createAc"
import EnterOtpModal from "@/components/modal/enterOtp"
import EnterPasswordModal from "@/components/modal/enterPassword"
import ForgotPasswordModal from "@/components/modal/forgotPassword"
import ResetPasswordModal from "@/components/modal/resetPassword"

const modaldemo = () => {
   const [open, setOpen] = useState(false);
   const [showModal, LoginSignupShowModal] = useState(false);
   const [showModalTwo, LoginSignupShowModalTwo] = useState(false);
   const [showModalCreateAc, createAcShowModal] = useState(false);
   const [showModalEnterOtp, enterOtpShowModal] = useState(false);
   const [showModalEnterPassword, enterPasswordShowModal] = useState(false);
   const [showModalForgotPassword, forgotPasswordShowModal] = useState(false);
   const [showModalResetPassword, resetPasswordShowModal] = useState(false);

   return (
      <div>
         <div className="mx-auto max-w-[1280px] px-4 min-h-[400px]">
            <div className="flex flex-wrap gap-10">



               <button
                  type="button"
                  className="primary-btn"
                  onClick={() => LoginSignupShowModal(true)}
               >
                  <span>Login / Sign Up</span>
               </button>



               <button
                  type="button"
                  className="primary-btn"
                  onClick={() => LoginSignupShowModalTwo(true)}
               >
                  <span>Login / Sign Up Two</span>
               </button>



               <button
                  type="button"
                  className="primary-btn"
                  onClick={() => createAcShowModal(true)}
               >
                  <span>Create Account</span>
               </button>



               <button
                  type="button"
                  className="primary-btn"
                  onClick={() => enterOtpShowModal(true)}
               >
                  <span>Enter OTP</span>
               </button>



               <button
                  type="button"
                  className="primary-btn"
                  onClick={() => enterPasswordShowModal(true)}
               >
                  <span>Enter Password</span>
               </button>



               <button
                  type="button"
                  className="primary-btn"
                  onClick={() => forgotPasswordShowModal(true)}
               >
                  <span>Forgot Password</span>
               </button>



               <button
                  type="button"
                  className="primary-btn"
                  onClick={() => resetPasswordShowModal(true)}
               >
                  <span>Reset Password</span>
               </button>


            </div>
         </div>


         <LoginSignupModal open={showModal} onClose={() => LoginSignupShowModal(false)} />
         <LoginSignupModalTwo open={showModalTwo} onClose={() => LoginSignupShowModalTwo(false)} />
         <CreateAcModal open={showModalCreateAc} onClose={() => createAcShowModal(false)} />
         <EnterOtpModal open={showModalEnterOtp} onClose={() => enterOtpShowModal(false)} />
         <EnterPasswordModal open={showModalEnterPassword} onClose={() => enterPasswordShowModal(false)} />
         <ForgotPasswordModal open={showModalForgotPassword} onClose={() => forgotPasswordShowModal(false)} />
         <ResetPasswordModal open={showModalResetPassword} onClose={() => resetPasswordShowModal(false)} />


      </div >
   );
};

export default modaldemo;