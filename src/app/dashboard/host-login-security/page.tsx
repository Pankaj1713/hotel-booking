"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const Listing = () => {


   return (
      <div>

         <div className="container mx-auto">
            <div className="mt-6 mb-16">
               <div className="mb-4">
                  <Link className="w-[32px] h-[32px] inline-flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out hover:bg-gray-200" href="/dashboard/host-my-account">
                     <Image
                        src="/chevron-arrow-black-left.svg"
                        alt="Icon"
                        width={10}
                        height={17}
                     />
                  </Link>
               </div>
               <div>
                  <h6 className="text-[24px] font-semibold"> Login & Security</h6>
               </div>
               <section className="mt-8">
                  <div className="border-color-2 border p-[20px] rounded-[12px]">
                     <div className="mb-5">
                        <label className="text-base font-semibold mb-1 block">Password</label>
                        <p className="text-sm light-text-color">Use strong and secure password to protect your account</p>
                     </div>
                     <div className="form-group">
                        <div className="relative">
                           <input className="form-control padding-right" type="text" placeholder="Current password" />
                           <span className="absolute right-4 top-0 bottom-0 m-auto w-[18px] h-[15px]">
                              <Image
                                 src="/eye-dark-icon.svg"
                                 alt="Icon"
                                 width={18}
                                 height={15}
                              />
                           </span>
                        </div>
                     </div>
                     <div className="form-group">
                        <input className="form-control" type="text" placeholder="New password" />
                     </div>
                     <div className="form-group">
                        <input className="form-control" type="text" placeholder="Confirm password" />
                     </div>
                     <div className="text-center mt-5">
                        <a className="primary-btn w-[266px]" href="javascript://">Update Password</a>
                     </div>
                  </div>
               </section>
               <section className="mt-6">
                  <div className="border-color-2 border p-[20px] rounded-[12px]">
                     <div className="mb-5">
                        <label className="text-base font-semibold mb-1 block">Social accounts</label>
                        <p className="text-sm light-text-color">Connect or disconnect your social accounts</p>
                     </div>

                     <div className="border-color-2 border p-[16px] rounded-[9px] flex justify-between items-center">
                        <div>
                           <div className="flex items-center gap-2">
                              <Image
                                 src="/g-icon.svg"
                                 alt="Icon"
                                 width={20}
                                 height={20}
                              /><p className="font-semibold">Google</p>

                           </div>
                           <p className="text-sm light-text-color mt-2">Connected</p>
                        </div>
                        <a className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline" href="javascript://">Disconnect</a>
                     </div>

                  </div>
               </section>
               <section className="mt-6">
                  <div className="border-color-2 border p-[20px] rounded-[12px]">
                     <div className="mb-5">
                        <label className="text-base font-semibold mb-1 block">Device history</label>
                     </div>

                     <div className="space-y-3">
                        <div className="border-color-2 border p-[16px] rounded-[9px] flex flex-col sm:flex-row justify-between items-center gap-6">
                           <div>
                              <div className="flex items-center gap-2">
                                 <Image
                                    src="/desktop-icon.svg"
                                    alt="Icon"
                                    width={24}
                                    height={19}
                                 /><p className="font-semibold">OS X 10.15.7 Chrome</p>

                              </div>
                              <p className="text-sm light-text-color mt-2">Chandigarh, Chandigarh · 8 September 2025 at 12:00</p>
                           </div>
                           <span className="bg-[#073A56] !text-white font-semibold text-sm px-8 h-[37px] rounded-full inline-flex justify-center items-center">Current Session</span>
                        </div>
                        <div className="border-color-2 border p-[16px] rounded-[9px] flex flex-col sm:flex-row justify-between items-center gap-6">
                           <div>
                              <div className="flex items-center gap-2">
                                 <i className="w-[24px] flex justify-center">
                                    <Image
                                       src="/mob-icon.svg"
                                       alt="Icon"
                                       width={14}
                                       height={24}
                                    />
                                 </i>
                                 <p className="font-semibold">OS X 10.15.7 Chrome</p>

                              </div>
                              <p className="text-sm light-text-color mt-2">Chandigarh, Chandigarh · 8 September 2025 at 12:00</p>
                           </div>
                           <a className="font-semibold underline hover:no-underline" href="javascript://">Log Out</a>
                        </div>
                     </div>


                  </div>
               </section>

            </div>
         </div>

      </div>
   );
};

export default Listing;
