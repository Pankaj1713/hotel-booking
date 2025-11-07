"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

const Req = () => {

   return (
      <div>
         <div className="container mx-auto mt-6 mb-16">
            <h5 className="text-[32px] font-bold mb-6">Earnings</h5>
            <div className="form-group">
               <select className="form-control select-control">
                  <option>All Listing</option>
                  <option>All Listing</option>
                  <option>All Listing</option>
               </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 mt-6 mb-10 gap-3.5 ">
               <div className="card bg-white [box-shadow:0px_6px_24px_0px_rgba(0,0,0,0.16)] flex items-center min-h-[128px] p-6 rounded-[20px]">
                  <div className="flex-1">
                     <h4 className="text-[24px] font-bold text-[#073A56]">20</h4>
                     <p className="text-sm font-medium mt-2">Total Bookings</p>
                  </div>
               </div>
               <div className="card bg-white [box-shadow:0px_6px_24px_0px_rgba(0,0,0,0.16)] flex items-center min-h-[128px] p-6 rounded-[20px]">
                  <div className="flex-1">
                     <h4 className="text-[24px] font-bold text-[#073A56]">20K</h4>
                     <p className="text-sm font-medium mt-2">Total Earning</p>
                  </div>
               </div>
               <div className="card bg-white [box-shadow:0px_6px_24px_0px_rgba(0,0,0,0.16)] flex items-center min-h-[128px] p-6 rounded-[20px]">
                  <div className="flex-1">
                     <h4 className="text-[24px] font-bold text-[#073A56]">20K</h4>
                     <p className="text-sm font-medium mt-2">Upcoming Earnings</p>
                  </div>
               </div>
            </div>

            <div>
               <div className="mb-6"> <h2 className="text-[24px] font-bold">Earning Graph</h2></div>
               <div>
                  <Image
                     src="/graph.jpg"
                     alt="Icon"
                     width={835}
                     height={167}
                  />
               </div>

            </div>

            <div className="mt-10">
               <div className="flex justify-between items-center mb-6">
                  <div> <h2 className="text-[24px] font-bold">Payouts</h2></div>
                  <div>
                     <Link className="font-semibold flex items-center gap-2 text-[#073A56]" href="/dashboard/transaction-history">
                        <span className="underline hover:no-underline">See Transaction History</span>
                        <i>
                           <Image
                              src="/chevron-arrow-blue-right.svg"
                              alt="Icon"
                              width={8}
                              height={13}
                           />
                        </i>
                     </Link>
                  </div>
               </div>
               <div className="border-color-2 border rounded-[9px] flex justify-between items-center overflow-hidden">
                  <div className="overflow-x-auto w-full">
                     <table className="w-full min-w-[1200px]">
                        <tr>
                           <th className="bg-[#F8F3F3] w-[30px] rounded-tl-[9px]"></th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">SR. NO.</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">PAYOUT ID</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">PAYOUT DATES</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">EARNING</th>
                           <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3 w-13">ACTION</th>
                           <th className="bg-[#F8F3F3] w-[30px] rounded-tr-[9px]"></th>
                        </tr>
                        <tr>
                           <td className="w-[30px]"></td>
                           <td className="text-sm light-text-color py-3">01.</td>
                           <td className="text-sm py-3">#24424</td>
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
                           <td className="text-sm py-3 border-t-1 border-color-2">#24424</td>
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
                           <td className="text-sm py-3 border-t-1 border-color-2">#24424</td>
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

            </div>



         </div>
      </div>
   );
};

export default Req;
