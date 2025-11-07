"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

const Mybookings = () => {
   const [activeTab, setActiveTab] = useState("pending");

   return (
      <div>
         <div className="container mx-auto my-6">
            <h5 className="text-[24px] font-semibold mb-6">My Bookings</h5>
            <div>
               {/* Tabs Header */}
               <div className="border border-color rounded-full overflow-x-auto scrollbar-hide">
                  <div className="flex justify-between w-[692px] md:w-full">
                     <button
                        onClick={() => setActiveTab("pending")}
                        className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full whitespace-nowrap ${activeTab === "pending"
                           ? "text-white bg-[#073A56]"
                           : "text-gray-500 hover:text-gray-700"
                           }`}
                     >
                        Pending Confirmation
                     </button>
                     <button
                        onClick={() => setActiveTab("confirmed")}
                        className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${activeTab === "confirmed"
                           ? "text-white bg-[#073A56]"
                           : "text-gray-500 hover:text-gray-700"
                           }`}
                     >
                        Confirmed
                     </button>
                     <button
                        onClick={() => setActiveTab("completed")}
                        className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${activeTab === "completed"
                           ? "text-white bg-[#073A56]"
                           : "text-gray-500 hover:text-gray-700"
                           }`}
                     >
                        Completed
                     </button>
                     <button
                        onClick={() => setActiveTab("cancelled")}
                        className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${activeTab === "cancelled"
                           ? "text-white bg-[#073A56]"
                           : "text-gray-500 hover:text-gray-700"
                           }`}
                     >
                        Cancelled
                     </button>
                  </div>
               </div>

               {/* Tabs Content */}
               <div className="mt-6">
                  {activeTab === "pending" && (

                     <div className="space-y-3">
                        {/* row start */}
                        <div className="rounded-[16px] p-[20px] border border-color-2 space-y-3">
                           <div className="gap-6 flex flex-col lg:flex-row items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <Image className="rounded-[6px] w-[56px] h-[56px] " src="/product.png" alt="img" width={56} height={56} />
                                 <p className="font-semibold">Apple Guest Stay</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">BOOKING DATE</label>
                                 <p className="font-medium mt-2">01/06/2020</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">GUEST</label>
                                 <p className="font-medium mt-2">1 guest</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">CHECK-IN - CHECK-OUT</label>
                                 <p className="font-medium mt-2">05/06/2020 - 06/06/2020</p>
                              </div>
                              <div>
                                 <Link className="primary-btn" href="/booking-details-pending">More Details</Link>
                              </div>
                           </div>
                        </div>
                        {/* row end */}
                        {/* row start */}
                        <div className="rounded-[16px] p-[20px] border border-color-2 space-y-3">
                           <div className="gap-6 flex flex-col lg:flex-row items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <Image className="rounded-[6px] w-[56px] h-[56px] " src="/product.png" alt="img" width={56} height={56} />
                                 <p className="font-semibold">Apple Guest Stay</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">BOOKING DATE</label>
                                 <p className="font-medium mt-2">01/06/2020</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">GUEST</label>
                                 <p className="font-medium mt-2">1 guest</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">CHECK-IN - CHECK-OUT</label>
                                 <p className="font-medium mt-2">05/06/2020 - 06/06/2020</p>
                              </div>
                              <div>
                                 <Link className="primary-btn" href="/booking-details-pending">More Details</Link>
                              </div>
                           </div>
                        </div>
                        {/* row end */}
                        {/* row start */}
                        <div className="rounded-[16px] p-[20px] border border-color-2 space-y-3">
                           <div className="gap-6 flex flex-col lg:flex-row items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <Image className="rounded-[6px] w-[56px] h-[56px] " src="/product.png" alt="img" width={56} height={56} />
                                 <p className="font-semibold">Apple Guest Stay</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">BOOKING DATE</label>
                                 <p className="font-medium mt-2">01/06/2020</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">GUEST</label>
                                 <p className="font-medium mt-2">1 guest</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">CHECK-IN - CHECK-OUT</label>
                                 <p className="font-medium mt-2">05/06/2020 - 06/06/2020</p>
                              </div>
                              <div>
                                <Link className="primary-btn" href="/booking-details-pending">More Details</Link>
                              </div>
                           </div>
                        </div>
                        {/* row end */}
                     </div>

                  )}
                  {activeTab === "confirmed" && (
                       <div className="space-y-3">
                        {/* row start */}
                        <div className="rounded-[16px] p-[20px] border border-color-2 space-y-3">
                           <div className="gap-6 flex flex-col lg:flex-row items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <Image className="rounded-[6px] w-[56px] h-[56px] " src="/product.png" alt="img" width={56} height={56} />
                                 <p className="font-semibold">Apple Guest Stay</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">BOOKING DATE</label>
                                 <p className="font-medium mt-2">01/06/2020</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">GUEST</label>
                                 <p className="font-medium mt-2">1 guest</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">CHECK-IN - CHECK-OUT</label>
                                 <p className="font-medium mt-2">05/06/2020 - 06/06/2020</p>
                              </div>
                              <div>
                                 <Link className="primary-btn" href="/booking-details-confirmed">More Details</Link>
                              </div>
                           </div>
                        </div>
                        {/* row end */}
                        {/* row start */}
                        <div className="rounded-[16px] p-[20px] border border-color-2 space-y-3">
                           <div className="gap-6 flex flex-col lg:flex-row items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <Image className="rounded-[6px] w-[56px] h-[56px] " src="/product.png" alt="img" width={56} height={56} />
                                 <p className="font-semibold">Apple Guest Stay</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">BOOKING DATE</label>
                                 <p className="font-medium mt-2">01/06/2020</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">GUEST</label>
                                 <p className="font-medium mt-2">1 guest</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">CHECK-IN - CHECK-OUT</label>
                                 <p className="font-medium mt-2">05/06/2020 - 06/06/2020</p>
                              </div>
                              <div>
                               <Link className="primary-btn" href="/booking-details-confirmed">More Details</Link>
                              </div>
                           </div>
                        </div>
                        {/* row end */}
                       
                     </div>
                  )}

                  {activeTab === "completed" && (
                    <div className="space-y-3">
                        {/* row start */}
                        <div className="rounded-[16px] p-[20px] border border-color-2 space-y-3">
                           <div className="gap-6 flex flex-col lg:flex-row items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <Image className="rounded-[6px] w-[56px] h-[56px] " src="/product.png" alt="img" width={56} height={56} />
                                 <p className="font-semibold">Apple Guest Stay</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">BOOKING DATE</label>
                                 <p className="font-medium mt-2">01/06/2020</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">GUEST</label>
                                 <p className="font-medium mt-2">1 guest</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">CHECK-IN - CHECK-OUT</label>
                                 <p className="font-medium mt-2">05/06/2020 - 06/06/2020</p>
                              </div>
                              <div>
                                 <Link className="primary-btn" href="/booking-details-completed">More Details</Link>
                              </div>
                           </div>
                        </div>
                        {/* row end */} 
                        
                     </div>
                  )}

                  {activeTab === "cancelled" && (
                    <div className="space-y-3">
                        {/* row start */}
                        <div className="rounded-[16px] p-[20px] border border-color-2 space-y-3">
                           <div className="gap-6 flex flex-col lg:flex-row items-center justify-between">
                              <div className="flex items-center gap-2">
                                 <Image className="rounded-[6px] w-[56px] h-[56px] " src="/product.png" alt="img" width={56} height={56} />
                                 <p className="font-semibold">Apple Guest Stay</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">BOOKING DATE</label>
                                 <p className="font-medium mt-2">01/06/2020</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">GUEST</label>
                                 <p className="font-medium mt-2">1 guest</p>
                              </div>
                              <div>
                                 <label className="text-[12px] light-text-color font-medium">CHECK-IN - CHECK-OUT</label>
                                 <p className="font-medium mt-2">05/06/2020 - 06/06/2020</p>
                              </div>
                              <div>
                                 <Link className="primary-btn" href="/booking-details-cancelled">More Details</Link>
                              </div>
                           </div>
                        </div>
                        {/* row end */} 
                        
                     </div>
                  )}

               </div>
            </div>
         </div>
      </div>
   );
};

export default Mybookings;
