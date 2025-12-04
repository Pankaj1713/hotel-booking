"use client";
import Image from "next/image";
import Link from "next/link"; 
import { useState } from "react";

const Req = () => {
   const [activeTab, setActiveTab] = useState("requests");

   return (
      <div>
         <div className="container mx-auto mt-6 mb-16">
            <h5 className="text-[24px] font-semibold mb-6">My Bookings</h5>
            <div>
               {/* Tabs Header */}
               <div className="overflow-x-auto no-scrollbar border border-color rounded-full">
                  <div className="flex justify-center min-w-[650px]">
                     <button
                        onClick={() => setActiveTab("requests")}
                        className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${activeTab === "requests"
                           ? "text-white bg-[#073A56]"
                           : "text-gray-500 hover:text-gray-700"
                           }`}
                     >
                        Requests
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
                        className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full whitespace-nowrap ${activeTab === "completed"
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
                  {activeTab === "requests" && (
                     <section>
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
                                          <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-request">
                                             <Image
                                                src="/eye-white-icon.svg"
                                                alt="Icon"
                                                width={14}
                                                height={12}
                                             />
                                          </Link>
                                          <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#038136] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                             <Image
                                                src="/check-white-icon.svg"
                                                alt="Icon"
                                                width={11}
                                                height={8}
                                             />
                                          </Link>
                                          <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#D60012] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                             <Image
                                                src="/cross-icon.svg"
                                                alt="Icon"
                                                width={9}
                                                height={9}
                                             />
                                          </Link>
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
                                          <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-request">
                                             <Image
                                                src="/eye-white-icon.svg"
                                                alt="Icon"
                                                width={14}
                                                height={12}
                                             />
                                          </Link>
                                          <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#038136] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                             <Image
                                                src="/check-white-icon.svg"
                                                alt="Icon"
                                                width={11}
                                                height={8}
                                             />
                                          </Link>
                                          <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#D60012] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                             <Image
                                                src="/cross-icon.svg"
                                                alt="Icon"
                                                width={9}
                                                height={9}
                                             />
                                          </Link>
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
                                          <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-request">
                                             <Image
                                                src="/eye-white-icon.svg"
                                                alt="Icon"
                                                width={14}
                                                height={12}
                                             />
                                          </Link>
                                          <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#038136] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                             <Image
                                                src="/check-white-icon.svg"
                                                alt="Icon"
                                                width={11}
                                                height={8}
                                             />
                                          </Link>
                                          <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#D60012] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="javscript://">
                                             <Image
                                                src="/cross-icon.svg"
                                                alt="Icon"
                                                width={9}
                                                height={9}
                                             />
                                          </Link>
                                       </div>
                                    </td>
                                    <td className="w-[30px]"></td>
                                 </tr>


                              </table>
                           </div>
                        </div>
                     </section>
                  )}
                  {activeTab === "confirmed" && (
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
                                    <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-confirmed">
                                       <Image
                                          src="/eye-white-icon.svg"
                                          alt="Icon"
                                          width={14}
                                          height={12}
                                       />
                                    </Link>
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
                                    <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-confirmed">
                                       <Image
                                          src="/eye-white-icon.svg"
                                          alt="Icon"
                                          width={14}
                                          height={12}
                                       />
                                    </Link>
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
                                    <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-confirmed">
                                       <Image
                                          src="/eye-white-icon.svg"
                                          alt="Icon"
                                          width={14}
                                          height={12}
                                       />
                                    </Link>
                                 </td>
                                 <td className="w-[30px]"></td>
                              </tr>


                           </table>
                        </div>
                     </div>
                  )}
                  {activeTab === "completed" && (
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
                                    <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-completed">
                                       <Image
                                          src="/eye-white-icon.svg"
                                          alt="Icon"
                                          width={14}
                                          height={12}
                                       />
                                    </Link>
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
                                    <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-completed">
                                       <Image
                                          src="/eye-white-icon.svg"
                                          alt="Icon"
                                          width={14}
                                          height={12}
                                       />
                                    </Link>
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
                                    <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-completed">
                                       <Image
                                          src="/eye-white-icon.svg"
                                          alt="Icon"
                                          width={14}
                                          height={12}
                                       />
                                    </Link>
                                 </td>
                                 <td className="w-[30px]"></td>
                              </tr>


                           </table>
                        </div>
                     </div>
                  )}

                  {activeTab === "cancelled" && (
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
                                    <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-cancelled">
                                       <Image
                                          src="/eye-white-icon.svg"
                                          alt="Icon"
                                          width={14}
                                          height={12}
                                       />
                                    </Link>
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
                                    <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-cancelled">
                                       <Image
                                          src="/eye-white-icon.svg"
                                          alt="Icon"
                                          width={14}
                                          height={12}
                                       />
                                    </Link>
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
                                    <Link className="w-[22px] h-[22px] inline-flex justify-center items-center rounded-full bg-[#073A56] transition-colors duration-300 ease-in-out hover:bg-gray-400" href="/dashboard/host-booking-details-cancelled">
                                       <Image
                                          src="/eye-white-icon.svg"
                                          alt="Icon"
                                          width={14}
                                          height={12}
                                       />
                                    </Link>
                                 </td>
                                 <td className="w-[30px]"></td>
                              </tr>


                           </table>
                        </div>
                     </div>
                  )}




               </div>
            </div>



         </div>
      </div>
   );
};

export default Req;
