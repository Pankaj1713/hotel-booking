import Image from "next/image";
const details = () => (
   <div>
      <div className="container mx-auto">
         <div className="flex justify-between gap-8 flex-col md:flex-row mt-10 mb-6">
            <div>
               <h2 className="text-[40px] lg:tex-[50px] font-semibold leading-14 mb-1.5">Private Room in Beirut</h2>
               <p className="text-[18px]">Entire Unit in Beirut• 3 guests • 1 bedroom • 2 beds • 1 bathroom</p>
            </div>
            <div className="flex gap-6">
               <a href="javascript://" className="text-base underline flex items-center gap-1.5 hover:no-underline"><Image src="/rating-star.svg" alt="Icon" width={20} height={20} /><span>4.5 (150)</span></a>
               <a href="javascript://" className="text-base underline flex items-center gap-1.5 hover:no-underline"><Image src="/heart-black-icon.svg" alt="Icon" width={20} height={20} /><span>Save</span></a>
               <a href="javascript://" className="text-base underline flex items-center gap-1.5 hover:no-underline"><Image src="/share-black-icon.svg" alt="Icon" width={20} height={20} /><span>Share</span></a>
            </div>
         </div>
         {/* scroll to nav start */}
         <div className="flex flex-wrap gap-6 md:gap-8 xl:gap-12 border-b-1 border-color-2 py-4 mb-5 sticky top-22 bg-white z-10">
            <a className="text-[#073a56] text-base font-semibold block" href="javascript://">Photos</a>
            <a className="light-text-color text-base block" href="javascript://">Overview</a>
            <a className="light-text-color text-base block" href="javascript://">Amenities</a>
            <a className="light-text-color text-base block" href="javascript://">Rules & Policies</a>
            <a className="light-text-color text-base block" href="javascript://">Calendar</a>
            <a className="light-text-color text-base block" href="javascript://">Location</a>
            <a className="light-text-color text-base block" href="javascript://">Reviews</a>
            <a className="light-text-color text-base block" href="javascript://">Shorts</a>
         </div>
         {/* scroll to nav end */}

         <section>
            <div className="flex gap-1 sm:gap-4">
               <div className="flex-1">
                  <div className="card">
                     <div>
                        <Image className="rounded-tl-[16px] rounded-bl-[16px] w-full h-[200px] sm:h-[542px] object-cover object-center" src="/product.png" alt="Icon" width={631} height={513} />
                     </div>
                  </div>
               </div>
               <div className="flex-1">
                  <div className="grid grid-cols-2 gap-1  sm:gap-4">
                     <div className="card">
                        <div>
                           <Image className="w-full h-[98px] sm:h-[263px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
                        </div>

                     </div>
                     <div className="card ">
                        <div>
                           <Image className="rounded-tr-[16px] w-full  h-[98px] sm:h-[263px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
                        </div>

                     </div>
                     <div className="card">
                        <div>
                           <Image className="w-full h-[98px] sm:h-[263px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
                        </div>

                     </div>
                     <div className="card">
                        <div>
                           <Image className="rounded-br-[16px] w-full h-[98px] sm:h-[263px] object-cover object-center" src="/product.png" alt="Icon" width={304} height={228} />
                        </div>

                     </div>
                  </div>
               </div>
            </div>
         </section>

         <div className="flex flex-col lg:flex-row  gap-6 mt-6 ">
            {/* left content start */}
            <div className="my-6 flex-1">
               <div className="flex flex-col lg:flex-row justify-between gap-6">
                  <div className="flex flex-1 gap-2">
                     <div>
                        <Image className="rounded-full" src="/profile.png" alt="Icon" width={70} height={70} />
                     </div>
                     <div>
                        <p className="text-base light-text-color">Hosted by</p>
                        <h6 className="text-lg font-semibold">Selena Doberm</h6>
                        <p className="text-sm  font-semibold light-text-color">5 years hosting</p>
                     </div>
                  </div>

                  <div className="flex justify-between items-center flex-1">
                     <div>
                        <a className="bg-[#BDBDBD] dark-text-color h-[56px] px-10 flex rounded-[9px] justify-center items-center transition-colors duration-300 ease-in-out hover:bg-gray-300" href="javascript://">Message Host</a>
                     </div>
                     <a href="javascript://">
                        <Image src="/flag-black-icon.svg" alt="Icon" width={18} height={19} />
                     </a>
                  </div>
               </div>
               <div className="border-t-1 border-color-2 mt-4 mb-7"></div>

               <div>
                  <h6 className="text-[20px] font-bold mb-6">Description</h6>
                  <p className="text-base leading-6">
                     Donec posuere elementum leo, id sollicitudin felis scelerisque vel. Duis sollicitudin ornare arcu vestibulum pretium. Sed ac velit eu dolor accumsan porttitor. Quisque eget bibendum ex. Nullam lobortis a quam in sagittis. Phasellus dui turpis, consequat non accumsan et, ultrices ut nulla. Phasellus consectetur mi nisi, ut pharetra odio tristique in. Etiam eget eros ac odio scelerisque mollis at et erat. Nunc id sapien sit amet ex interdum elementum ac sed libero.
                  </p>
                  <div className="mt-4">
                     <a className="text-base font-semibold underline flex gap-3 items-center hover:no-underline" href="javascript://">Read More <i><Image src="/arrow-down-black-icon.svg" alt="Icon" width={12} height={9} /></i> </a>
                  </div>
               </div>
               <div className="border-t-1 border-color-2 mt-4 mb-7"></div>
               <div>
                  <h6 className="text-[20px] font-bold mb-6">Amenities</h6>

                  <div className="grid grid-cols-2 grid-rows-3 gap-9 pl-4">
                     <div className="flex items-center gap-3">
                        <i><Image src="/kitchen-black-icon.svg" alt="Icon" width={17} height={17} /></i>
                        <p>Kitchen</p>
                     </div>

                     <div className="flex items-center gap-3">
                        <i><Image src="/wifi-black-icon.svg" alt="Icon" width={20} height={14} /></i>
                        <p>Free Wireless Internet</p>
                     </div>

                     <div className="flex items-center gap-3">
                        <i><Image src="/machine-black-icon.svg" alt="Icon" width={20} height={22} /></i>
                        <p>Washing Machine</p>
                     </div>

                     <div className="flex items-center gap-3">
                        <i><Image src="/pool-black-icon.svg" alt="Icon" width={20} height={18} /></i>
                        <p>Pool</p>
                     </div>

                     <div className="flex items-center gap-3">
                        <i><Image src="/tv-black-icon.svg" alt="Icon" width={20} height={19} /></i>
                        <p>Television</p>
                     </div>

                     <div className="flex items-center gap-3">
                        <i><Image src="/bbq-black-icon.svg" alt="Icon" width={17} height={24} /></i>
                        <p>Barbecue</p>
                     </div>
                  </div>
                  <div className="mt-8">
                     <a className="text-base font-semibold underline flex gap-3 items-center hover:no-underline" href="javascript://">Show All Amenities <i><Image src="/arrow-down-black-icon.svg" alt="Icon" width={12} height={9} /></i> </a>
                  </div>
                  <div className="border-t-1 border-color-2 mt-4 mb-7"></div>

                  <div className="space-y-5">
                     <div className="flex items-center gap-4">
                        <i className="w-[20px] text-center"><Image src="/checkin-black-icon.svg" alt="Icon" width={21} height={20} /></i>
                        <div>
                           <p className="font-bold">Check-in</p>
                           <p className="text-sm light-text-color mt-1.5">From 15:00 to 18:00</p>
                           <p className="text-sm light-text-color">You’ll need to let the property know in advance what time you’ll arrive.</p>
                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <i className="w-[20px] text-center"><Image src="/checkout-black-icon.svg" alt="Icon" width={21} height={20} /></i>
                        <div>
                           <p className="font-bold">Check-out</p>
                           <p className="text-sm light-text-color mt-1.5">From 8:00 to 11:00</p>

                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <i className="w-[20px] text-center"><Image src="/cancel-black-icon.svg" alt="Icon" width={17} height={20} /></i>
                        <div>
                           <p className="font-bold">Cancellation</p>
                           <p className="text-sm light-text-color mt-1.5">Full refund before 24 hours.</p>

                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <i className="w-[20px] text-center"><Image src="/smoke-black-icon.svg" alt="Icon" width={22} height={21} /></i>
                        <div>
                           <p className="font-bold">Smoking</p>
                           <p className="text-sm light-text-color mt-1.5">Smoking not allowed</p>

                        </div>
                     </div>
                     <div className="flex items-center gap-4">
                        <i className="w-[20px] text-center"><Image src="/foot-black-icon.svg" alt="Icon" width={22} height={21} /></i>
                        <div>
                           <p className="font-bold">Pets</p>
                           <p className="text-sm light-text-color mt-1.5">Pets are not allowed</p>

                        </div>
                     </div>
                  </div>
               </div>
               <div className="border-t-1 border-color-2 mt-4 mb-7"></div>
               <div>
                  <h6 className="text-[20px] font-bold mb-6">Calendar</h6>
                  <div>
                     <Image className="w-full" src="/cal-dummy.png" alt="Icon" width={847} height={330} />
                  </div>
               </div>
            </div>
            {/* left content end */}

            {/* right sidebar start */}
            <div className="sticky top-50">
               <div className="w-full xl:w-[413px] p-[32px] shadow-[0px_2px_20px_0px_#0000001F] rounded-[24px]">
                  <p className="text-lg mb-4"><strong className="text-[24px] font-semibold text-[#073A56]">$3,333</strong>  for 2 nights</p>
                  <div className="rounded-[12px] border border-color-2 p-6">
                     <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4 px-4">
                        <div>
                           <p className="flex gap-4 text-base">Check-in <Image src="/calender-black-icon-2.svg" alt="Icon" width={20} height={20} /> </p>
                           <p className="text-base mt-2.5">16/07/2025</p>
                        </div>

                        <div className="border-l-1 border-color-2 pl-4">
                           <p className="flex gap-4 text-base">Check-out <Image src="/calender-black-icon-2.svg" alt="Icon" width={20} height={20} /> </p>
                           <p className="text-base mt-2.5">18/07/2025</p>
                        </div>
                     </div>
                     <div>
                        <p className="flex gap-4 text-lg">Guests</p>
                        <p className="text-base mt-2">2 adults</p>
                     </div>
                  </div>
                  <div className="mt-8">
                     <a className="primary-btn w-full block" href="javascript://">Request to Book</a>
                  </div>
               </div>
            </div>
            {/* right sidebar start */}
         </div>


         <div>
            <div className="border-t-1 border-color-2 mt-4 mb-7"></div>
            <div>
               <h6 className="text-[20px] font-bold mb-6">Location</h6>
               <div className="rounded-[16px] overflow-hidden">
                  <iframe className="border-0 w-full h-[420px]" src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d2965.0824050173574!2d-93.63905729999999!3d41.998507000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sWebFilings%2C+University+Boulevard%2C+Ames%2C+IA!5e0!3m2!1sen!2sus!4v1390839289319" width="100%" height="100%" ></iframe>
               </div>
            </div>

            <div className="border-t-1 border-color-2 mt-4 mb-7"></div>

            <div>
               <h6 className="flex text-[20px] font-bold mb-6 gap-3">Reviews - <span className="font-normal flex items-center gap-1.5"><Image src="/rating-star.svg" alt="Icon" width={24} height={23} /><span>4.5 (150)</span></span></h6>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="rounded-[16px] border border-color p-8 gap-10">
                     <div>
                        <div className="flex items-center gap-3">
                           <div>
                              <Image className="rounded-full w-[40px] h-[40px] object-cover object-center" src="/profile.png" alt="Icon" width={40} height={40} />
                           </div>
                           <div>
                              <h6>William</h6>
                              <div className="flex items-center gap-2.5">
                                 <div className="flex gap-1 mt-1">
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                 </div>
                                 <p className="text-sm pt-1">5.0 • July 2025</p>
                              </div>
                           </div>
                        </div>
                        <div>
                           <p className="light-text-color text-sm mt-4">Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium eget sit amet nulla.</p>
                        </div>
                     </div>
                  </div>
                  <div className="rounded-[16px] border border-color p-8 gap-10">
                     <div>
                        <div className="flex items-center gap-3">
                           <div>
                              <Image className="rounded-full w-[40px] h-[40px] object-cover object-center" src="/profile.png" alt="Icon" width={40} height={40} />
                           </div>
                           <div>
                              <h6>William</h6>
                              <div className="flex items-center gap-2.5">
                                 <div className="flex gap-1 mt-1">
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                 </div>
                                 <p className="text-sm pt-1">5.0 • July 2025</p>
                              </div>
                           </div>
                        </div>
                        <div>
                           <p className="light-text-color text-sm mt-4">Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium eget sit amet nulla.</p>
                        </div>
                     </div>
                  </div>
                  <div className="rounded-[16px] border border-color p-8 gap-10">
                     <div>
                        <div className="flex items-center gap-3">
                           <div>
                              <Image className="rounded-full w-[40px] h-[40px] object-cover object-center" src="/profile.png" alt="Icon" width={40} height={40} />
                           </div>
                           <div>
                              <h6>William</h6>
                              <div className="flex items-center gap-2.5">
                                 <div className="flex gap-1 mt-1">
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                 </div>
                                 <p className="text-sm pt-1">5.0 • July 2025</p>
                              </div>
                           </div>
                        </div>
                        <div>
                           <p className="light-text-color text-sm mt-4">Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium eget sit amet nulla.</p>
                        </div>
                     </div>
                  </div>
                  <div className="rounded-[16px] border border-color p-8 gap-10">
                     <div>
                        <div className="flex items-center gap-3">
                           <div>
                              <Image className="rounded-full w-[40px] h-[40px] object-cover object-center" src="/profile.png" alt="Icon" width={40} height={40} />
                           </div>
                           <div>
                              <h6>William</h6>
                              <div className="flex items-center gap-2.5">
                                 <div className="flex gap-1 mt-1">
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                    <span>
                                       <Image src="/rating-star.svg" alt="Icon" width={18} height={18} />
                                    </span>
                                 </div>
                                 <p className="text-sm pt-1">5.0 • July 2025</p>
                              </div>
                           </div>
                        </div>
                        <div>
                           <p className="light-text-color text-sm mt-4">Nunc tempus vulputate fringilla. Aenean quis felis quis nulla aliquet dapibus iaculis nec lorem. Nullam vel est non purus aliquam pretium eget sit amet nulla.</p>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="mt-8">
                  <a className="text-base font-semibold underline flex gap-3 items-center hover:no-underline" href="javascript://">Show All Reviews <i><Image src="/arrow-down-black-icon.svg" alt="Icon" width={12} height={9} /></i> </a>
               </div>
            </div>

            <div className="border-t-1 border-color-2 mt-4 mb-7"></div>

            <div>
               <h6 className="text-[20px] font-bold mb-6">Explore Shorts of Properties</h6>
               <div className="flex flex-col lg:flex-row gap-5">
                  <div className="card relative overflow-hidden flex-1">
                     <div>
                        <Image className="w-full h-[520px] object-cover object-center rounded-[16px]" src="/product.png" alt="Icon" width={305} height={520} />
                     </div>
                     <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
                        <div className="flex items-center gap-2 absolute left-4 bottom-4">
                           <div>
                              <Image className="w-[40px] h-[40px] object-cover object-center rounded-full" src="/product.png" alt="Icon" width={40} height={40} />
                           </div>
                           <div>
                              <h6 className="text-base font-semibold text-white">Seaside Serenity Villa</h6>
                              <p className="text-sm text-white gap-0.5 flex items-center"><i><Image className="w-[17px] h-[14px]" src="/eye-icon.svg" alt="Icon" width={17} height={14} /></i><span></span> 600 views </p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="card relative overflow-hidden flex-1">
                     <div>
                        <Image className="w-full h-[520px] object-cover object-center rounded-[16px]" src="/product.png" alt="Icon" width={305} height={520} />
                     </div>
                     <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
                        <div className="flex items-center gap-2 absolute left-4 bottom-4">
                           <div>
                              <Image className="w-[40px] h-[40px] object-cover object-center rounded-full" src="/product.png" alt="Icon" width={40} height={40} />
                           </div>
                           <div>
                              <h6 className="text-base font-semibold text-white">Seaside Serenity Villa</h6>
                              <p className="text-sm text-white gap-0.5 flex items-center"><i><Image className="w-[17px] h-[14px]" src="/eye-icon.svg" alt="Icon" width={17} height={14} /></i><span></span> 600 views </p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="card relative overflow-hidden flex-1">
                     <div>
                        <Image className="w-full h-[520px] object-cover object-center rounded-[16px]" src="/product.png" alt="Icon" width={305} height={520} />
                     </div>
                     <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
                        <div className="flex items-center gap-2 absolute left-4 bottom-4">
                           <div>
                              <Image className="w-[40px] h-[40px] object-cover object-center rounded-full" src="/product.png" alt="Icon" width={40} height={40} />
                           </div>
                           <div>
                              <h6 className="text-base font-semibold text-white">Seaside Serenity Villa</h6>
                              <p className="text-sm text-white gap-0.5 flex items-center"><i><Image className="w-[17px] h-[14px]" src="/eye-icon.svg" alt="Icon" width={17} height={14} /></i><span></span> 600 views </p>
                           </div>
                        </div>
                     </div>
                  </div>
                  <div className="card relative overflow-hidden flex-1">
                     <div>
                        <Image className="w-full h-[520px] object-cover object-center rounded-[16px]" src="/product.png" alt="Icon" width={305} height={520} />
                     </div>
                     <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
                        <div className="flex items-center gap-2 absolute left-4 bottom-4">
                           <div>
                              <Image className="w-[40px] h-[40px] object-cover object-center rounded-full" src="/product.png" alt="Icon" width={40} height={40} />
                           </div>
                           <div>
                              <h6 className="text-base font-semibold text-white">Seaside Serenity Villa</h6>
                              <p className="text-sm text-white gap-0.5 flex items-center"><i><Image className="w-[17px] h-[14px]" src="/eye-icon.svg" alt="Icon" width={17} height={14} /></i><span></span> 600 views </p>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>


         </div>

      </div>

      <div className="border-t-1 border-color-2 mt-8 mb-10"></div>

      <div className="container mx-auto">
         <div className="flex justify-between items-center mb-8">
            <h2 className="text-[40px] font-semibold">Similar listings</h2>
            <div className="flex gap-2">
               <a className="flex justify-center items-center w-[48px] h-[48px] bg-[#073A56] rounded-[9px] transition-colors duration-300 ease-in-out hover:bg-[#08548a]" href="javascript://">
                  <Image src="/arrow-snav-white-left.svg" alt="Icon" width={16} height={13} />
               </a>
               <a className="flex justify-center items-center w-[48px] h-[48px] bg-[#073A56] rounded-[9px] transition-colors duration-300 ease-in-out hover:bg-[#08548a]" href="javascript://">
                  <Image src="/arrow-snav-white-right.svg" alt="Icon" width={16} height={13} />
               </a>

            </div>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
               <div className="relative">
                  <a className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]" href="javascript://"></a>
                  <Image src="/product.png" alt="Icon" width={305} height={220} className="w-full" />
               </div>
               <div className="p-4">
                  <div className="space-y-2">
                     <h4 className="text-base font-semibold cursor-pointer hover:underline">Seaside Serenity Villa</h4>
                     <p className="flex items-center gap-1.5">
                        <i>
                           <Image src="/star-icon.svg" alt="Icon" width={16} height={16} />
                        </i>
                        <span className="text-sm">4.5 (150)</span>
                     </p>
                     <p className="flex items-center gap-1.5"><i>
                        <Image src="/location2-icon.svg" alt="Icon" width={12} height={15} />
                     </i> <span>Beirut, Lebanon, Middle East</span> </p>
                  </div>
                  <div className="flex justify-between mt-6">
                     <p className="primary-text-color"><strong>$100</strong>/night</p>
                     <a className="flex gap-1.5 items-center" href="javascript://"><span className="underline hover:no-underline">View Details</span> <i>
                        <Image src="/arrow-right-icon.svg" alt="Icon" width={16} height={13} />
                     </i></a>
                  </div>
               </div>

            </div>
            <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
               <div className="relative">
                  <a className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]" href="javascript://"></a>
                  <Image src="/product.png" alt="Icon" width={305} height={220} className="w-full" />
               </div>
               <div className="p-4">
                  <div className="space-y-2">
                     <h4 className="text-base font-semibold cursor-pointer hover:underline">Seaside Serenity Villa</h4>
                     <p className="flex items-center gap-1.5">
                        <i>
                           <Image src="/star-icon.svg" alt="Icon" width={16} height={16} />
                        </i>
                        <span className="text-sm">4.5 (150)</span>
                     </p>
                     <p className="flex items-center gap-1.5"><i>
                        <Image src="/location2-icon.svg" alt="Icon" width={12} height={15} />
                     </i> <span>Beirut, Lebanon, Middle East</span> </p>
                  </div>
                  <div className="flex justify-between mt-6">
                     <p className="primary-text-color"><strong>$100</strong>/night</p>
                     <a className="flex gap-1.5 items-center" href="javascript://"><span className="underline hover:no-underline">View Details</span> <i>
                        <Image src="/arrow-right-icon.svg" alt="Icon" width={16} height={13} />
                     </i></a>
                  </div>
               </div>

            </div>
            <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
               <div className="relative">
                  <a className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]" href="javascript://"></a>
                  <Image src="/product.png" alt="Icon" width={305} height={220} className="w-full" />
               </div>
               <div className="p-4">
                  <div className="space-y-2">
                     <h4 className="text-base font-semibold cursor-pointer hover:underline">Seaside Serenity Villa</h4>
                     <p className="flex items-center gap-1.5">
                        <i>
                           <Image src="/star-icon.svg" alt="Icon" width={16} height={16} />
                        </i>
                        <span className="text-sm">4.5 (150)</span>
                     </p>
                     <p className="flex items-center gap-1.5"><i>
                        <Image src="/location2-icon.svg" alt="Icon" width={12} height={15} />
                     </i> <span>Beirut, Lebanon, Middle East</span> </p>
                  </div>
                  <div className="flex justify-between mt-6">
                     <p className="primary-text-color"><strong>$100</strong>/night</p>
                     <a className="flex gap-1.5 items-center" href="javascript://"><span className="underline hover:no-underline">View Details</span> <i>
                        <Image src="/arrow-right-icon.svg" alt="Icon" width={16} height={13} />
                     </i></a>
                  </div>
               </div>

            </div>
            <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
               <div className="relative">
                  <a className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]" href="javascript://"></a>
                  <Image src="/product.png" alt="Icon" width={305} height={220} className="w-full" />
               </div>
               <div className="p-4">
                  <div className="space-y-2">
                     <h4 className="text-base font-semibold cursor-pointer hover:underline">Seaside Serenity Villa</h4>
                     <p className="flex items-center gap-1.5">
                        <i>
                           <Image src="/star-icon.svg" alt="Icon" width={16} height={16} />
                        </i>
                        <span className="text-sm">4.5 (150)</span>
                     </p>
                     <p className="flex items-center gap-1.5"><i>
                        <Image src="/location2-icon.svg" alt="Icon" width={12} height={15} />
                     </i> <span>Beirut, Lebanon, Middle East</span> </p>
                  </div>
                  <div className="flex justify-between mt-6">
                     <p className="primary-text-color"><strong>$100</strong>/night</p>
                     <a className="flex gap-1.5 items-center" href="javascript://"><span className="underline hover:no-underline">View Details</span> <i>
                        <Image src="/arrow-right-icon.svg" alt="Icon" width={16} height={13} />
                     </i></a>
                  </div>
               </div>

            </div>
         </div>
      </div>
   </div>
);
export default details;