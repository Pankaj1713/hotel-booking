"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, Zap, ZapOff } from "lucide-react";

const Req = () => {
   const [activeListingOpen, setActiveListingOpen] = useState(false);
   const [instantBookingOpen, setInstantBookingOpen] = useState(false);
   const [isActive, setIsActive] = useState(true);
   const [instantBooking, setInstantBooking] = useState(false);
   const [activeTab, setActiveTab] = useState("listingdetails");

   const activeRef = useRef<HTMLDivElement>(null);
   const bookingRef = useRef<HTMLDivElement>(null);

   // Close dropdowns when clicking outside
   useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
         if (
            activeRef.current &&
            !activeRef.current.contains(e.target as Node) &&
            bookingRef.current &&
            !bookingRef.current.contains(e.target as Node)
         ) {
            setActiveListingOpen(false);
            setInstantBookingOpen(false);
         }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
   }, []);

   return (
      <div className="container mx-auto mt-6 mb-16">
         <div className="flex justify-between items-center mb-6">
            <h5 className="text-[24px] font-semibold">Apple Guest Stay (#23452)</h5>

            <div className="flex gap-2 items-center">
               {/* Active Listing Dropdown */}
               <div className="relative" ref={activeRef}>
                  <button
                     onClick={() => setActiveListingOpen(!activeListingOpen)}
                     className="flex items-center gap-2 bg-white px-4 py-2 rounded-md  text-sm font-medium underline"
                  >
                     <span
                        className={`h-2.5 w-2.5 rounded-full  ${isActive ? "bg-[#038136] " : "bg-[#D60012]"
                           }`}
                     ></span>
                     {isActive ? "Active Listing" : "Inactive Listing"}
                     <ChevronDown className="w-4 h-4 " />
                  </button>

                  {activeListingOpen && (
                     <div
                        className={`absolute top-12 right-0 w-80 bg-white shadow-[4px_0px_24px_0px_rgba(0,0,0,0.12)] rounded-2xl px-4.5 py-2 z-20 transform transition-all duration-200 ease-out opacity-100 scale-100 animate-fadeIn`}
                     >
                        <div
                           onClick={() => {
                              setIsActive(true);
                              setActiveListingOpen(false);
                           }}
                           className="flex items-center justify-between py-4 hover:text-[#073A56] cursor-pointer"
                        >
                           <div className="flex items-center gap-2">
                              <span className="h-2.5 w-2.5 rounded-full bg-[#038136]"></span>
                              <span>Mark as Active</span>
                           </div>
                           {isActive && <Check className="w-4.5 h-4.5" />}
                        </div>
                        <div
                           onClick={() => {
                              setIsActive(false);
                              setActiveListingOpen(false);
                           }}
                           className="flex items-center justify-between py-4 hover:text-[#073A56]  cursor-pointer border-t-1 border-color-2"
                        >
                           <div className="flex items-center gap-2">
                              <span className="h-2.5 w-2.5 rounded-full bg-[#D60012]"></span>
                              <span>Mark as Inactive</span>
                           </div>
                           {!isActive && <Check className="w-4.5 h-4.5" />}
                        </div>
                     </div>
                  )}
               </div>

               {/* Instant Booking Dropdown */}
               <div className="relative" ref={bookingRef}>
                  <button
                     onClick={() => setInstantBookingOpen(!instantBookingOpen)}
                     className="flex items-center gap-2 bg-white px-4 py-2 rounded-md text-sm font-medium underline"
                  >
                     {instantBooking ? (
                        <Image
                           src="/spark-black-icon.svg"
                           alt="Icon"
                           width={11}
                           height={18}
                        />
                     ) : (
                        <Image
                           src="/spark-black-icon2.svg"
                           alt="Icon"
                           width={11}
                           height={18}
                        />
                     )}
                     {instantBooking ? "Instant Booking On" : "Instant Booking Off"}
                     <ChevronDown className="w-4 h-4" />
                  </button>

                  {instantBookingOpen && (
                     <div
                        className={`absolute top-12 right-0 w-80 bg-white shadow-[4px_0px_24px_0px_rgba(0,0,0,0.12)] rounded-2xl px-4.5 py-2 z-20 transform transition-all duration-200 ease-out opacity-100 scale-100 animate-fadeIn`}
                     >
                        <div
                           onClick={() => {
                              setInstantBooking(true);
                              setInstantBookingOpen(false);
                           }}
                           className="flex items-center justify-between py-4 hover:text-[#073A56] cursor-pointer"
                        >
                           <div className="flex items-center gap-2">
                              <Image
                                 src="/spark-black-icon.svg"
                                 alt="Icon"
                                 width={11}
                                 height={18}
                              />
                              <span>Instant Booking On</span>
                           </div>
                           {instantBooking && <Check className="w-4.5 h-4.5" />}
                        </div>
                        <div
                           onClick={() => {
                              setInstantBooking(false);
                              setInstantBookingOpen(false);
                           }}
                           className="flex items-center justify-between py-4 hover:text-[#073A56]  cursor-pointer border-t-1 border-color-2"
                        >
                           <div className="flex items-center gap-2">
                              <Image
                                 src="/spark-black-icon2.svg"
                                 alt="Icon"
                                 width={12}
                                 height={18}
                              />
                              <span>Instant Booking Off</span>
                           </div>
                           {!instantBooking && <Check className="w-4.5 h-4.5" />}
                        </div>
                     </div>
                  )}
               </div>

               <div className="ml-2">
                  <a className="outline-btn" href="javascript://">Preview Listing</a>
               </div>
            </div>
         </div>

         <div>
            {/* Tabs Header */}
            <div className="flex gap-3">
               <button
                  onClick={() => setActiveTab("listingdetails")}
                  className={`px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${activeTab === "listingdetails"
                     ? "text-white bg-[#073A56]"
                     : "light-text-color hover:text-gray-700"
                     }`}
               >
                  Listing Details
               </button>
               <button
                  onClick={() => setActiveTab("pricingavailability")}
                  className={`px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${activeTab === "pricingavailability"
                     ? "text-white bg-[#073A56]"
                     : "light-text-color hover:text-gray-700"
                     }`}
               >
                  Pricing & Availability
               </button>
               <button
                  onClick={() => setActiveTab("policiesrules")}
                  className={`px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${activeTab === "policiesrules"
                     ? "text-white bg-[#073A56]"
                     : "light-text-color hover:text-gray-700"
                     }`}
               >
                  Policies & Rules
               </button>
               <button
                  onClick={() => setActiveTab("shorts")}
                  className={`px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${activeTab === "shorts"
                     ? "text-white bg-[#073A56]"
                     : "light-text-color hover:text-gray-700"
                     }`}
               >
                  Shorts
               </button>

               <button
                  onClick={() => setActiveTab("reviewsratings")}
                  className={`px-10 border border-color-2 py-3 text-sm transition-all duration-300 rounded-full ${activeTab === "reviewsratings"
                     ? "text-white bg-[#073A56]"
                     : "light-text-color hover:text-gray-700"
                     }`}
               >
                  Reviews Ratings
               </button>


            </div>


            {/* Tabs Content */}
            <div className="mt-6">
               {activeTab === "listingdetails" && (

                  <section className="space-y-6">
                     <div className="border-color-2 border p-[16px] rounded-[9px]  gap-6">
                        <div>
                           <div className="flex justify-between mb-5">
                              <div>
                                 <h6 className="font-semibold text-base">Photos (5)</h6>
                              </div>
                              <div>
                                 <a className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline" href="javascript://">Edit</a>
                              </div>
                           </div>

                           <div className="flex gap-3">
                              <div className="flex-1">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={288}
                                    height={136}
                                    className="w-full h-[136px] object-cover rounded-[12px]"
                                 />
                              </div>
                               <div className="flex-1">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={288}
                                    height={136}
                                    className="w-full h-[136px] object-cover rounded-[12px]"
                                 />
                              </div>
                               <div className="flex-1">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={288}
                                    height={136}
                                    className="w-full h-[136px] object-cover rounded-[12px]"
                                 />
                              </div>
                               <div className="flex-1">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={288}
                                    height={136}
                                    className="w-full h-[136px] object-cover rounded-[12px]"
                                 />
                              </div>

                           </div>

                        </div>

                     </div>
                     <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
                        <div>
                           <div className="flex justify-between mb-5">
                              <div>
                                 <h6 className="font-semibold text-base">Listing Title</h6>
                              </div>
                              <div>
                                 <a className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline" href="javascript://">Edit</a>
                              </div>
                           </div>
                           <p className="light-text-color">Apple Guest Stay</p>
                        </div>
                     </div>
                      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
                        <div>
                           <div className="flex justify-between mb-5">
                              <div>
                                 <h6 className="font-semibold text-base">Listing Description</h6>
                              </div>
                              <div>
                                 <a className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline" href="javascript://">Edit</a>
                              </div>
                           </div>
                           <p className="light-text-color font-light leading-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi vitae massa ac ante blandit tristique. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Nam eget tellus eu massa feugiat faucibus sed ut massa. Cras nulla sem, semper sit amet luctus a, porta quis velit. Suspendisse eget dapibus mi. Aliquam erat volutpat. Vivamus non neque varius, efficitur metus ut, malesuada massa. </p>
                        </div>
                     </div>
                       <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
                        <div>
                           <div className="flex justify-between mb-5">
                              <div>
                                 <h6 className="font-semibold text-base">Amenities</h6>
                              </div>
                              <div>
                                 <a className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline" href="javascript://">Edit</a>
                              </div>
                           </div>
                           <div className="flex gap-10">
                              <div className="space-y-4 flex-1">
                                 <p className="light-text-color">Air conditioning</p>
                                 <p className="light-text-color">Cleaning products</p>
                                 <p className="light-text-color">Cooking basics</p>
                              </div>
                               <div className="space-y-4 flex-1">
                                 <p className="light-text-color">Air conditioning</p>
                                 <p className="light-text-color">Cleaning products</p>
                                 <p className="light-text-color">Cooking basics</p>
                              </div>
                               <div className="space-y-4 flex-1">
                                 <p className="light-text-color">Air conditioning</p>
                                 <p className="light-text-color">Cleaning products</p>
                                 <p className="light-text-color">Cooking basics</p>
                              </div>
                               <div className="space-y-4 flex-1">
                                 <p className="light-text-color">Air conditioning</p>
                                 <p className="light-text-color">Cleaning products</p>
                                 <p className="light-text-color">Cooking basics</p>
                              </div>
                               <div className="space-y-4 flex-1">
                                 <p className="light-text-color">Air conditioning</p>
                                 <p className="light-text-color">Cleaning products</p>
                                 <p className="light-text-color">Cooking basics</p>
                              </div>
                               <div className="space-y-4 flex-1">
                                 <p className="light-text-color">Air conditioning</p>
                                 <p className="light-text-color">Cleaning products</p>
                                 <p className="light-text-color">Cooking basics</p>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
                        <div>
                           <div className="flex justify-between mb-5">
                              <div>
                                 <h6 className="font-semibold text-base">Safety Equipments</h6>
                              </div>
                              <div>
                                 <a className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline" href="javascript://">Edit</a>
                              </div>
                           </div>
                           <div className="flex gap-10">
                              <div className="space-y-4 flex-1">
                                 <p className="light-text-color">Security camera</p>
                                 <p className="light-text-color">Weapon</p>
                                 <p className="light-text-color">Dangerous animals</p>
                              </div>
                               
                           </div>
                        </div>
                     </div>
                      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
                        <div>
                           <div className="flex justify-between mb-5">
                              <div>
                                 <h6 className="font-semibold text-base">Address</h6>
                              </div>
                              <div>
                                 <a className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline" href="javascript://">Edit</a>
                              </div>
                           </div>
                           <p className="light-text-color">Sector 126 greater mohali SBP, Sector 126, Sahibzada Ajit Singh Nagar, Punjab 140301</p>
                        </div>
                     </div>
                      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
                        <div>
                           <div className="flex justify-between mb-5">
                              <div>
                                 <h6 className="font-semibold text-base">Property Type</h6>
                              </div>
                              <div>
                                 <a className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline" href="javascript://">Edit</a>
                              </div>
                           </div>
                           <p className="light-text-color">House &gt; An Entire Place</p>
                        </div>
                     </div>
                      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
                        <div>
                           <div className="flex justify-between mb-5">
                              <div>
                                 <h6 className="font-semibold text-base">Guests & Rooms</h6>
                              </div>
                              <div>
                                 <a className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline" href="javascript://">Edit</a>
                              </div>
                           </div>
                           <div className="flex gap-10">
                              <div className="space-y-4 flex-1">
                                 <p className="light-text-color">Number of guests:- 4</p>
                                 <p className="light-text-color">Number of bedrooms:- 2</p>
                                 <p className="light-text-color">Number of beds:- 2</p>
                                 <p className="light-text-color">Bathrooms:- 2</p>
                                 <p className="light-text-color">Nannies/Drivers Room:- 0</p>
                              </div>
                               
                           </div>
                        </div>
                     </div>
                  </section>

               )}
               {activeTab === "pricingavailability" && (
                  <div className="p-6">
                     pricingavailability

                  </div>
               )}
               {activeTab === "policiesrules" && (
                  <section className="p-6">
                     policiesrules

                  </section>
               )}

               {activeTab === "shorts" && (
                  <section className="p-6">
                     Drafts

                  </section>
               )}

               {activeTab === "reviewsratings" && (
                  <section className="p-6">
                     Reviews & Ratings

                  </section>
               )}




            </div>
         </div>
      </div>
   );
};

export default Req;
