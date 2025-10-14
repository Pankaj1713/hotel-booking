import Image from "next/image";
const details = () => (
   <div>
      <div className="mx-auto max-w-[1280px] px-6 xl:px-0">
         <div className="flex justify-between gap-8 flex-col md:flex-row my-10">
            <div>
               <h2 className="text-[50px] font-semibold leading-14 mb-1.5">Private Room in Beirut</h2>
               <p className="text-[18px]">Entire Unit in Beirut• 3 guests • 1 bedroom • 2 beds • 1 bathroom</p>
            </div>
            <div className="flex gap-6">
               <a href="javascript://" className="text-base underline flex items-center gap-1.5 hover:no-underline"><Image src="/rating-star.svg" alt="Icon" width={20} height={20} /><span>4.5 (150)</span></a>
               <a href="javascript://" className="text-base underline flex items-center gap-1.5 hover:no-underline"><Image src="/heart-black-icon.svg" alt="Icon" width={20} height={20} /><span>Save</span></a>
               <a href="javascript://" className="text-base underline flex items-center gap-1.5 hover:no-underline"><Image src="/share-black-icon.svg" alt="Icon" width={20} height={20} /><span>Share</span></a>
            </div>
         </div>
         {/* scroll to nav start */}
         <div className="flex flex-wrap gap-10 border-b-1 border-color-2 pb-3 mb-4">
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

            <div className="container">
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
            </div>

         </section>





      </div>
   </div>
);
export default details;