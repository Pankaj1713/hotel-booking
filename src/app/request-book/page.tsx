"use client";
import Image from "next/image";


const booking = () => {

   return (
      <div>
         <div className="container mx-auto">
            <div className="mt-8 mb-16">
               <a className="inline-flex items-center gap-2.5 text-[24px] font-semibold" href="javscript://">
                  <i className="w-[23px] flex justify-center">
                     <Image
                        src="/chevron-arrow-black-left.svg"
                        alt="Icon"
                        width={10}
                        height={17}
                     />
                  </i> Request to book</a>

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

                     <div>
                        <h5 className="text-[20px] font-bold mb-5">Ground Rules</h5>
                        <p className="text-sm">We ask every guest to remember a few simple things about what makes a great guest.</p>

                        <ul className="list-disc ml-6 space-y-1.5 mt-4">
                           <li className="text-sm light-text-color">Follow the house rules</li>
                           <li className="text-sm light-text-color">Treat your Host’s home like your own</li>
                        </ul>
                     </div>
                     <div className="mt-4.5 mb-6 border-t-1 border-color-2"></div>
                     <p className="font-semibold">The host has 24 hours to accept your request. You'll pay now, but get a full refund if the booking isn't confirmed.</p>
                     <div className="mt-4.5 mb-10 border-t-1 border-color-2"></div>
                     <p className="text-xs light-text-color">By selecting the button below, I agree to the Host's <a className="font-semibold underline hover:no-underline" href="javascript://">House Rules, Ground rules for guests, Lebnon Rental's Rebooking and Refund Policy</a> and that Lebnon Rental can <a className="font-semibold underline hover:no-underline" href="javascript://">charge my payment method</a> if I' m responsible for damage.</p>

                     <div className="mt-5">
                        <a className="primary-btn min-w-[243px]" href="javascript://">Continue</a>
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
                              <p>Lebnon Rental Guarantee</p>
                              <p className="font-medium">$10</p>
                           </div>
                           <div className="flex justify-between">
                              <p>Taxes</p>
                              <p className="font-medium">$30</p>
                           </div>
                           <div className="my-4.5 border-t-1 border-color-2"></div>
                           <div className="flex justify-between">
                              <p className="font-bold">Total</p>
                              <p className="font-bold">$2060</p>
                           </div>
                        </div>
                     </div>
                     <div className="rounded-[20px] p-6 bg-[#038136] mt-4">
                        <h6 className="flex items-center gap-1.5 text-[16px] font-bold text-white"> <i className="w-[23px] flex justify-center">
                           <Image
                              src="/verified-white-icon.svg"
                              alt="Icon"
                              width={18}
                              height={20}
                           />
                        </i> Lebanon Rental Guarantee</h6>
                        <div className="flex justify-between mt-3 mb-5">
                           <h3 className="text-[24px] white-text font-bold text-white ">$10</h3>
                           <div>
                              <label className="relative inline-flex items-center cursor-pointer">
                                 <input type="checkbox" className="sr-only peer" />
                                 <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-[#389B60] transition-all duration-300 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                              </label>
                           </div>
                        </div>
                        <p className="text-sm text-white leading-5">Lebanon Rental guarantee their booking and refunds in case of dissatisfaction or things going wrong</p>
                     </div>
                  </div>
                  {/* right sidebar end */}
               </div>

            </div>

         </div>
      </div>
   );
};

export default booking;
