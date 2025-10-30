"use client";
import Image from "next/image";

const Listing = () => {

   return (
      <div className="my-6">

         <div className="container mx-auto">
            <h2 className="text-[32px] font-bold mb-6">Welcome John Doe!</h2>

            <div className="grid grid-cols-1  lg:grid-cols-2 xl:grid-cols-3 gap-5">
               <div className="card flex flex-col sm:flex-row items-center gap-4 border border-color-2 p-0 sm:p-[16px] sm:pr-12 rounded-[12px] relative">
                  <i className="absolute right-4 top-4"><Image
                     src="/alert-red-icon.svg"
                     alt="Icon"
                     width={20}
                     height={20}
                  /></i>
                  <div className="w-full sm:w-auto">
                     <Image
                        src="/product.png"
                        alt="Icon"
                        width={132}
                        height={132}
                        className="w-full sm:w-[132px] h-[132px] rounded-tl-[8px] rounded-tr-[8px] rounded-bl-0 rounded-br-0 sm:rounded-[8px] object-cover"
                     />
                  </div>
                  <div className="p-[16px] pt-0 sm:p-0 flex-1 w-full">
                     <h6 className="text-base font-bold">Confirm important details</h6>
                     <p className="text-[#D60012] text-xs mt-0.5">Required to publish</p>
                     <p className="text-base font-bold mt-2">Apple Guest Stays</p>
                     <div>
                        <a className="text-[#073A56] mt-2 text-sm font-medium underline inline-flex gap-2 items-center hover:no-underline" href="javascript://">Start <i className="pt-1"><Image
                           src="/chevron-arrow-black-right.svg"
                           alt="Icon"
                           width={7}
                           height={11}
                        /></i></a>
                     </div>
                  </div>
               </div>
               <div className="card flex flex-col sm:flex-row items-center gap-4 border border-color-2 p-0 sm:p-[16px] sm:pr-12 rounded-[12px] relative">
                  <i className="absolute right-4 top-4"><Image
                     src="/alert-red-icon.svg"
                     alt="Icon"
                     width={20}
                     height={20}
                  /></i>
                  <div className="w-full sm:w-auto">
                     <Image
                        src="/product.png"
                        alt="Icon"
                        width={132}
                        height={132}
                        className="w-full sm:w-[132px] h-[132px] rounded-tl-[8px] rounded-tr-[8px] rounded-bl-0 rounded-br-0 sm:rounded-[8px] object-cover"
                     />
                  </div>
                  <div className="p-[16px] pt-0 sm:p-0 flex-1 w-full">
                     <h6 className="text-base font-bold">Confirm important details</h6>
                     <p className="text-[#D60012] text-xs mt-0.5">Required to publish</p>
                     <p className="text-base font-bold mt-2">Apple Guest Stays</p>
                     <div>
                        <a className="text-[#073A56] mt-2 text-sm font-medium underline inline-flex gap-2 items-center hover:no-underline" href="javascript://">Start <i className="pt-1"><Image
                           src="/chevron-arrow-black-right.svg"
                           alt="Icon"
                           width={7}
                           height={11}
                        /></i></a>
                     </div>
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 mt-10 gap-3.5">

               <div className="card bg-white [box-shadow:0px_6px_24px_0px_rgba(0,0,0,0.16)] flex items-center min-h-[128px] p-6 rounded-[20px]">
                  <div className="flex-1">
                     <h4 className="text-[24px] font-bold text-[#073A56]">20</h4>
                     <p className="text-sm font-medium mt-2">Total Bookings</p>
                  </div>
                  <div>
                     <i className="flex bg-[#073A56] justify-center items-center w-[60px] h-[60px] rounded-full">
                        <Image
                           src="/tb-white-icon.svg"
                           alt="Icon"
                           width={25}
                           height={27}
                        />
                     </i>
                  </div>
               </div>
               <div className="card bg-white [box-shadow:0px_6px_24px_0px_rgba(0,0,0,0.16)] flex items-center min-h-[128px] p-6 rounded-[20px]">
                  <div className="flex-1">
                     <h4 className="text-[24px] font-bold text-[#073A56]">20K</h4>
                     <p className="text-sm font-medium mt-2">Total Earning</p>
                  </div>
                  <div>
                     <i className="flex bg-[#073A56] justify-center items-center w-[60px] h-[60px] rounded-full">
                        <Image
                           src="/doller-white-icon.svg"
                           alt="Icon"
                           width={16}
                           height={28}
                        />
                     </i>
                  </div>
               </div>
               <div className="card bg-white [box-shadow:0px_6px_24px_0px_rgba(0,0,0,0.16)] flex items-center min-h-[128px] p-6 rounded-[20px]">
                  <div className="flex-1">
                     <h4 className="text-[24px] font-bold text-[#073A56]">4.5</h4>
                     <p className="text-sm font-medium mt-2">Reviews</p>
                  </div>
                  <div>
                     <i className="flex bg-[#073A56] justify-center items-center w-[60px] h-[60px] rounded-full">
                        <Image
                           src="/doller-white-icon.svg"
                           alt="Icon"
                           width={29}
                           height={27}
                        />
                     </i>
                  </div>
               </div>
               <div className="card bg-white [box-shadow:0px_6px_24px_0px_rgba(0,0,0,0.16)] flex items-center min-h-[128px] p-6 rounded-[20px]">
                  <div className="flex-1">
                     <h4 className="text-[24px] font-bold text-[#073A56]">20</h4>
                     <p className="text-sm font-medium mt-2">Active Listing</p>
                  </div>
                  <div>
                     <i className="flex bg-[#073A56] justify-center items-center w-[60px] h-[60px] rounded-full">
                        <Image
                           src="/home-white-icon.svg"
                           alt="Icon"
                           width={27}
                           height={27}
                        />
                     </i>
                  </div>
               </div>

            </div>

            <section className="mt-10">
               <div className="flex justify-between items-center mb-6">
                  <div> <h2 className="text-[24px] font-bold">Today’s Booking Request</h2></div>
                  <div>
                     <a className="font-semibold flex items-center gap-2 text-[#073A56]" href="javascript">
                        <span className="underline hover:no-underline">See All</span>
                        <i>
                           <Image
                              src="/arrow-right-icon2.svg"
                              alt="Icon"
                              width={16}
                              height={13}
                           />
                        </i>
                     </a>
                  </div>
               </div>
               <div className="border-color-2 border rounded-[9px] flex justify-between items-center overflow-hidden">
                  <div className="overflow-x-auto w-full">
                     <table className="w-full min-w-[1200px]">
                        <tr>
                           <th className="bg-[#F8F3F3] w-[30px] rounded-tl-[9px]"></th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">SR. NO.</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">GUEST NAME</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">LISTING NAME</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">NO OF GUESTS</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">CHECK-IN/CHECK-OUT</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">PRICE</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3 w-13">ACTION</th>
                           <th className="bg-[#F8F3F3] w-[30px] rounded-tr-[9px]"></th>
                        </tr>
                        <tr>
                           <td className="w-[30px]"></td>
                           <td className="text-sm light-text-color py-3">01.</td>
                           <td className="py-3">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/profile.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="rounded-full w-[35px] h-[35px] object-cover"
                                 />
                                 William Smith
                              </p>
                           </td>
                           <td className="text-sm py-3">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="w-[35px] h-[35px] rounded-[4px] object-cover"
                                 />
                                 River Side View
                              </p>

                           </td>
                           <td className="text-sm py-3">1 guest</td>
                           <td className="text-sm py-3">05/06/2020 - 06/06/2020</td>
                           <td className="text-sm py-3">$100</td>
                           <td className="py-3">
                              <div className="flex gap-2">
                                 <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                    <Image
                                       src="/eye-white-icon.svg"
                                       alt="Icon"
                                       width={14}
                                       height={12}
                                    />
                                 </a>
                                 <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#038136] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                    <Image
                                       src="/check-white-icon.svg"
                                       alt="Icon"
                                       width={11}
                                       height={8}
                                    />
                                 </a>
                                 <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#D60012] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                    <Image
                                       src="/cross-icon.svg"
                                       alt="Icon"
                                       width={9}
                                       height={9}
                                    />
                                 </a>
                              </div>
                           </td>
                           <td className="w-[30px]"></td>
                        </tr>
                        <tr>
                           <td className="w-[30px]"></td>
                           <td className="text-sm light-text-color py-3 border-t-1 border-color-2">02.</td>
                           <td className="py-3 border-t-1 border-color-2">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/profile.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="rounded-full w-[35px] h-[35px] object-cover"
                                 />
                                 William Smith
                              </p>
                           </td>
                           <td className="text-sm py-3 border-t-1 border-color-2">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="w-[35px] h-[35px] rounded-[4px] object-cover"
                                 />
                                 River Side View
                              </p>

                           </td>
                           <td className="text-sm py-3 border-t-1 border-color-2">1 guest</td>
                           <td className="text-sm py-3 border-t-1 border-color-2">05/06/2020 - 06/06/2020</td>
                           <td className="text-sm py-3 border-t-1 border-color-2">$100</td>
                           <td className="py-3 border-t-1 border-color-2">
                              <div className="flex gap-2">
                                 <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                    <Image
                                       src="/eye-white-icon.svg"
                                       alt="Icon"
                                       width={14}
                                       height={12}
                                    />
                                 </a>
                                 <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#038136] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                    <Image
                                       src="/check-white-icon.svg"
                                       alt="Icon"
                                       width={11}
                                       height={8}
                                    />
                                 </a>
                                 <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#D60012] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                    <Image
                                       src="/cross-icon.svg"
                                       alt="Icon"
                                       width={9}
                                       height={9}
                                    />
                                 </a>
                              </div>
                           </td>
                           <td className="w-[30px]"></td>
                        </tr>
                        <tr>
                           <td className="w-[30px]"></td>
                           <td className="text-sm light-text-color py-3 border-t-1 border-color-2">03.</td>
                           <td className="py-3 border-t-1 border-color-2">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/profile.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="rounded-full w-[35px] h-[35px] object-cover"
                                 />
                                 William Smith
                              </p>
                           </td>
                           <td className="text-sm py-3 border-t-1 border-color-2">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="w-[35px] h-[35px] rounded-[4px] object-cover"
                                 />
                                 River Side View
                              </p>

                           </td>
                           <td className="text-sm py-3 border-t-1 border-color-2">1 guest</td>
                           <td className="text-sm py-3 border-t-1 border-color-2">05/06/2020 - 06/06/2020</td>
                           <td className="text-sm py-3 border-t-1 border-color-2">$100</td>
                           <td className="py-3 border-t-1 border-color-2">
                              <div className="flex gap-2">
                                 <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                    <Image
                                       src="/eye-white-icon.svg"
                                       alt="Icon"
                                       width={14}
                                       height={12}
                                    />
                                 </a>
                                 <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#038136] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                    <Image
                                       src="/check-white-icon.svg"
                                       alt="Icon"
                                       width={11}
                                       height={8}
                                    />
                                 </a>
                                 <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#D60012] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                    <Image
                                       src="/cross-icon.svg"
                                       alt="Icon"
                                       width={9}
                                       height={9}
                                    />
                                 </a>
                              </div>
                           </td>
                           <td className="w-[30px]"></td>
                        </tr>


                     </table>
                  </div>
               </div>
            </section>
            <section className="mt-10 mb-16">
               <div className="flex justify-between items-center mb-6">
                  <div> <h2 className="text-[24px] font-bold">Today’s Booking</h2></div>
                  <div>
                     <a className="font-semibold flex items-center gap-2 text-[#073A56]" href="javascript">
                        <span className="underline hover:no-underline">See All</span>
                        <i>
                           <Image
                              src="/arrow-right-icon2.svg"
                              alt="Icon"
                              width={16}
                              height={13}
                           />
                        </i>
                     </a>
                  </div>
               </div>
               <div className="border-color-2 border rounded-[9px] flex justify-between items-center overflow-hidden">
                  <div className="overflow-x-auto w-full">
                     <table className="w-full min-w-[1200px]">
                        <tr>
                           <th className="bg-[#F8F3F3] w-[30px] rounded-tl-[9px]"></th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">SR. NO.</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">GUEST NAME</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">LISTING NAME</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">NO OF GUESTS</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">CHECK-IN/CHECK-OUT</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">PRICE</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3 w-13">ACTION</th>
                           <th className="bg-[#F8F3F3] w-[30px] rounded-tr-[9px]"></th>
                        </tr>
                        <tr>
                           <td className="w-[30px]"></td>
                           <td className="text-sm light-text-color py-3">01.</td>
                           <td className="py-3">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/profile.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="rounded-full w-[35px] h-[35px] object-cover"
                                 />
                                 William Smith
                              </p>
                           </td>
                           <td className="text-sm py-3">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="w-[35px] h-[35px] rounded-[4px] object-cover"
                                 />
                                 River Side View
                              </p>

                           </td>
                           <td className="text-sm py-3">1 guest</td>
                           <td className="text-sm py-3">05/06/2020 - 06/06/2020</td>
                           <td className="text-sm py-3">$100</td>
                           <td className="py-3">
                              <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                 <Image
                                    src="/eye-white-icon.svg"
                                    alt="Icon"
                                    width={14}
                                    height={12}
                                 />
                              </a>
                           </td>
                           <td className="w-[30px]"></td>
                        </tr>
                        <tr>
                           <td className="w-[30px]"></td>
                           <td className="text-sm light-text-color py-3 border-t-1 border-color-2">02.</td>
                           <td className="py-3 border-t-1 border-color-2">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/profile.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="rounded-full w-[35px] h-[35px] object-cover"
                                 />
                                 William Smith
                              </p>
                           </td>
                           <td className="text-sm py-3 border-t-1 border-color-2">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="w-[35px] h-[35px] rounded-[4px] object-cover"
                                 />
                                 River Side View
                              </p>

                           </td>
                           <td className="text-sm py-3 border-t-1 border-color-2">1 guest</td>
                           <td className="text-sm py-3 border-t-1 border-color-2">05/06/2020 - 06/06/2020</td>
                           <td className="text-sm py-3 border-t-1 border-color-2">$100</td>
                           <td className="py-3 border-t-1 border-color-2">
                              <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                 <Image
                                    src="/eye-white-icon.svg"
                                    alt="Icon"
                                    width={14}
                                    height={12}
                                 />
                              </a>
                           </td>
                           <td className="w-[30px]"></td>
                        </tr>
                        <tr>
                           <td className="w-[30px]"></td>
                           <td className="text-sm light-text-color py-3 border-t-1 border-color-2">03.</td>
                           <td className="py-3 border-t-1 border-color-2">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/profile.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="rounded-full w-[35px] h-[35px] object-cover"
                                 />
                                 William Smith
                              </p>
                           </td>
                           <td className="text-sm py-3 border-t-1 border-color-2">
                              <p className="text-sm flex items-center gap-1.5">
                                 <Image
                                    src="/product.png"
                                    alt="Icon"
                                    width={35}
                                    height={35}
                                    className="w-[35px] h-[35px] rounded-[4px] object-cover"
                                 />
                                 River Side View
                              </p>

                           </td>
                           <td className="text-sm py-3 border-t-1 border-color-2">1 guest</td>
                           <td className="text-sm py-3 border-t-1 border-color-2">05/06/2020 - 06/06/2020</td>
                           <td className="text-sm py-3 border-t-1 border-color-2">$100</td>
                           <td className="py-3 border-t-1 border-color-2">
                              <a className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                 <Image
                                    src="/eye-white-icon.svg"
                                    alt="Icon"
                                    width={14}
                                    height={12}
                                 />
                              </a>
                           </td>
                           <td className="w-[30px]"></td>
                        </tr>


                     </table>
                  </div>
               </div>
            </section>

         </div>


      </div>
   );
};

export default Listing;
