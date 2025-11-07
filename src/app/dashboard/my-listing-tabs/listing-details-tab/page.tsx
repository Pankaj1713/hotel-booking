"use client";
import Image from "next/image"; 

const Req = () => {
   return (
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

               <div className="flex flex-col md:flex-row gap-3">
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
               <div className="flex flex-wrap justify-center lg:justify-start lg:flex-row gap-10">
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
   );
};

export default Req;
