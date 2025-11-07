"use client";
import Image from "next/image";
import Link from "next/link";

const Listing = () => {

   return (
      <div className="my-6">

         <div className="container mx-auto">
            <div className="my-4">
               <Link className="w-[32px] h-[32px] inline-flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out hover:bg-gray-200" href="/dashboard/earnings">
                  <Image
                     src="/chevron-arrow-black-left.svg"
                     alt="Icon"
                     width={10}
                     height={17}
                  />
               </Link>
            </div>

            <section>
               <div className="mb-6">
                  <h2 className="text-[24px] font-bold">Transaction History</h2>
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
