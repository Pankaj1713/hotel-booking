"use client";
import { useState } from "react";
import Image from "next/image";
import CancelRequestModal from "@/components/modal/cancelRequest"
import RateYourStayModal from "@/components/modal/rateYourStay"
import SubmitReviewModal from "@/components/modal/submitReview"


const booking = () => {
   const [open, setOpen] = useState(false);
   const [showModal, CancelRequestShowModal] = useState(false);
   const [rateYourStayshowModal, RateYourStayShowModal] = useState(false);
   const [submitReviewshowModal, SubmitReviewShowModal] = useState(false);


   return (
      <div>
         <div className="container mx-auto">
            <div className="mt-8 mb-16">
               <div className="mb-4">
                  <a className="w-[32px] h-[32px] inline-flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out hover:bg-gray-200" href="javscript://">
                     <Image
                        src="/chevron-arrow-black-left.svg"
                        alt="Icon"
                        width={10}
                        height={17}
                     />
                  </a>
               </div>
               <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 justify-between">
                  <div>
                     <h6 className="text-[24px] font-semibold">
                        Booking Details </h6>
                     <div className="flex flex-col sm:flex-row gap-2 mt-2">
                        <p className="whitespace-nowrap">Booking id:- #35894350</p>
                        <a className="text-[#073A56] whitespace-nowrap flex items-center gap-1 underline hover:no-underline" href="javascript://">  <Image
                           src="/eye-blue-icon.svg"
                           alt="Icon"
                           width={16}
                           height={13}

                        /> View Receipt</a>
                     </div>
                  </div>

                  <div>
                     <span className="!text-white bg-[#FFB743] text-sm font-semibold rounded-full px-6 py-2 block text-center">Pending Confirmation</span>
                  </div>
               </div>

               <div className="flex flex-col sm:flex-row mt-8 gap-12">
                  {/* left content start */}
                  <div className="flex-1">
                     <div className="flex items-center gap-5">
                        <Image
                           src="/product.png"
                           alt="Icon"
                           width={120}
                           height={120}
                           className="rounded-[12px] h-[120px] w-[120px]"
                        />
                        <div className="space-y-1.5">
                           <h6 className="text-base font-semibold">Seaside Serenity Villa</h6>
                           <p className="text-sm flex items-center gap-1.5">
                              <i>
                                 <Image
                                    src="/star.svg"
                                    alt="Icon"
                                    width={15}
                                    height={14}
                                    className="rounded-[12px]"
                                 />
                              </i>
                              <span>4.5 (150)</span>
                           </p>
                           <p className="text-sm flex items-center gap-1.5"> <i>
                              <Image
                                 src="/location2-icon.svg"
                                 alt="Icon"
                                 width={15}
                                 height={14}
                                 className="rounded-[12px]"
                              />
                           </i><span>Beirut, Lebanon, Middle East</span></p>
                        </div>
                     </div>
                     <div className="my-4.5 border-t-1 border-color-2"></div>
                     <div>
                        <h5 className="text-[20px] font-bold mb-5">Booking Date</h5>
                        <p className="light-text-color text-sm mt-1.5">20/06/2025</p>

                     </div>
                     <div className="my-4.5 border-t-1 border-color-2"></div>
                     <div>
                        <h5 className="text-[20px] font-bold mb-5">Your Trip</h5>
                        <div className="space-y-5">
                           <div className="flex justify-between items-center">
                              <div>
                                 <label className="font-semibold">Dates</label>
                                 <p className="light-text-color text-sm mt-1.5">16/07/2025 - 18/07/2025</p>
                              </div>
                              <div>
                                 <a className="flex gap-1.5 font-semibold underline" href="javascript://">
                                    <i>
                                       <Image
                                          src="/pencil-black-icon.svg"
                                          alt="Icon"
                                          width={15}
                                          height={15}
                                       />
                                    </i>
                                    <span>Edit</span>
                                 </a>
                              </div>
                           </div>
                           <div className="flex justify-between items-center">
                              <div>
                                 <label className="font-semibold">Guests</label>
                                 <p className="light-text-color text-sm mt-1">2 guests</p>
                              </div>
                              <div>
                                 <a className="flex gap-1.5 font-semibold underline" href="javascript://">
                                    <i>
                                       <Image
                                          src="/pencil-black-icon.svg"
                                          alt="Icon"
                                          width={15}
                                          height={15}
                                       />
                                    </i>
                                    <span>Edit</span>
                                 </a>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="mt-4.5 mb-6 border-t-1 border-color-2"></div>
                     <div>
                        <h5 className="text-[20px] font-bold mb-5">Cancellation Policy</h5>
                        <p className="text-sm light-text-color">This reservation is non-refundable.</p>
                        <div className="mt-5">
                           <a className="flex font-semibold underline hover:no-underline" href="javascript://">
                              Learn more
                           </a>
                        </div>
                     </div>
                     <div className="mt-4.5 mb-6 border-t-1 border-color-2"></div>
                     <div className="rounded-[20px] p-[32px] bg-[#038136] mt-10">
                        <div className="gap-6">
                           <div>
                              <h4 className="flex gap-2 items-start lg:items-center text-white font-semibold text-[20px]"> <Image
                                 src="/verified-white-icon.svg"
                                 alt="Icon"
                                 width={18}
                                 height={20}
                              />Lebanon Guarantee Assured</h4>
                              <p className="text-white max-w-[540px] mt-3.5 leading-6">Fusce sodales lorem odio, at iaculis est vehicula quis. Etiam tempus massa odio, vitae lacinia orci blandit sed.</p>
                           </div>

                        </div>
                     </div>
                     <div className="mt-4.5 mb-6 border-t-1 border-color-2"></div>
                     <div>
                        <h5 className="text-[20px] font-bold mb-5">Ground Rules</h5>
                        <p className="text-sm">We ask every guest to remember a few simple things about what makes a great guest.</p>

                        <ul className="list-disc ml-6 space-y-1.5 mt-4">
                           <li className="text-sm light-text-color">Follow the house rules</li>
                           <li className="text-sm light-text-color">Treat your Host’s home like your own</li>
                        </ul>
                     </div>
                     <div className="mt-4.5 mb-6 border-t-1 border-color-2"></div>
                     <div>
                        <h5 className="text-[20px] font-bold mb-5">Rating & Review</h5>
                        <div className="flex gap-2.5 items-center">
                           <Image
                              src="/rating-star.svg"
                              alt="Icon"
                              width={23}
                              height={22}
                           />
                           <Image
                              src="/rating-star.svg"
                              alt="Icon"
                              width={23}
                              height={22}
                           />

                           <Image
                              src="/rating-star.svg"
                              alt="Icon"
                              width={23}
                              height={22}
                           />
                           <Image
                              src="/rating-star.svg"
                              alt="Icon"
                              width={23}
                              height={22}
                           />
                           <Image
                              src="/rating-star.svg"
                              alt="Icon"
                              width={23}
                              height={22}
                           />
                        </div>
                        <p className="text-sm mt-2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam semper arcu ligula, et tempus urna tincidunt ac. Vivamus at auctor nunc. Sed tincidunt elit eget egestas auctor.</p>


                     </div>
                     <div className="mt-4.5 mb-6 border-t-1 border-color-2"></div>
                     <div className="flex flex-col lg:flex-row gap-6 justify-between items-center">
                        <div>
                           <p className="text-sm">Request cancels in</p>
                           <h5 className="text-[20px] font-bold mt-4">14h : 29m : 10s</h5>
                        </div>
                        <div>
                           <a onClick={() => CancelRequestShowModal(true)} className="bg-[#EA0D0D] !text-white px-8 py-4 min-w-[243px] rounded-[9px] inline-block text-center transition-colors duration-300 ease-in-out hover:bg-red-700" href="javascript://">Cancel Request</a>
                        </div>
                     </div>
                     <div className="mt-4.5 mb-6 border-t-1 border-color-2"></div>
                     <div className="flex flex-col lg:flex-row gap-6 lg:gap-2 items-center">
                        <a onClick={() => SubmitReviewShowModal(true)} className="primary-btn gap-2" href="javascript://"> <i> <Image src="/repeat-white-icon.svg" alt="Repeat" width={20} height={20} /></i> Book Again</a>
                        <a onClick={() => RateYourStayShowModal(true)} className="bg-[#F8CD46] text-[#353535] px-8 py-4 min-w-[243px] rounded-[9px] inline-block text-center transition-colors duration-300 ease-in-out hover:bg-yellow-500" href="javascript://">Rate your Stay</a>
                     </div>

                  </div>
                  {/* left content end */}

                  {/* right sidebar start */}
                  <div className="w-full max-w-[373px]">
                     <div className="border border-color-2 rounded-[16px] p-6">
                        <h5 className="text-[20px] font-bold mb-5">Price Details</h5>
                        <div className="space-y-4">
                           <div className="flex justify-between">
                              <p>2 nights x $1000</p>
                              <p className="font-medium">$2000</p>
                           </div>
                           <div className="flex justify-between">
                              <p>Platform Fee</p>
                              <p className="font-medium">$20</p>
                           </div>

                           <div className="flex justify-between">
                              <p>Taxes</p>
                              <p className="font-medium">$30</p>
                           </div>
                           <div className="my-4.5 border-t-1 border-color-2"></div>
                           <div className="flex justify-between">
                              <p className="font-bold">Total</p>
                              <p className="font-bold">$2050</p>
                           </div>
                        </div>
                     </div>
                     <div className="border border-color-2 rounded-[16px] p-6 mt-6">
                        <div className="flex justify-center">
                           <Image className="w-[100px] h-[100px] rounded-full" src="/profile.png" alt="Profile Pic" width={100} height={100} />
                        </div>
                        <div className="text-center mt-3">
                           <h6 className="text-xl font-semibold" >Selena Doberman</h6>
                           <p className="light-text-color text-sm font-semibold mt-1.5">5 years hosting</p>
                        </div>
                        <div className="mt-5">
                           <a className="primary-btn w-full" href="javascript://">Message Host</a>
                        </div>
                     </div>
                  </div>
                  {/* right sidebar end */}
               </div>
            </div>
         </div>
         <CancelRequestModal open={showModal} onClose={() => CancelRequestShowModal(false)} />
         <RateYourStayModal open={rateYourStayshowModal} onClose={() => RateYourStayShowModal(false)} />
         <SubmitReviewModal open={submitReviewshowModal} onClose={() => SubmitReviewShowModal(false)} />


      </div>
   );
};

export default booking;
