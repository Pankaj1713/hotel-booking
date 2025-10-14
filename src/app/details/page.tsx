import Image from "next/image";
const details = () => (
   <div>
      <div className="container mx-auto">
         <div className="flex justify-between gap-8 flex-col md:flex-row my-10">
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
         <div className="flex flex-wrap gap-6 md:gap-8 xl:gap-12 border-b-1 border-color-2 pb-4 mb-5">
            <a className="light-text-color text-base font-semibold block" href="javascript://">Photos</a>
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
               <div className="border border-color-2 my-4"></div>

               <div>
                  <h6 className="text-[20px] font-bold">Description</h6>
                  <p className="text-base leading-6 mt-6">
                     Donec posuere elementum leo, id sollicitudin felis scelerisque vel. Duis sollicitudin ornare arcu vestibulum pretium. Sed ac velit eu dolor accumsan porttitor. Quisque eget bibendum ex. Nullam lobortis a quam in sagittis. Phasellus dui turpis, consequat non accumsan et, ultrices ut nulla. Phasellus consectetur mi nisi, ut pharetra odio tristique in. Etiam eget eros ac odio scelerisque mollis at et erat. Nunc id sapien sit amet ex interdum elementum ac sed libero.
                  </p>
                  <div className="mt-4">
                     <a className="text-sm font-semibold underline flex gap-2 items-center hover:no-underline" href="javascript://">Read More <i><Image src="/arrow-down-black-icon.svg" alt="Icon" width={12} height={9} /></i> </a>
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

      </div>
   </div>
);
export default details;