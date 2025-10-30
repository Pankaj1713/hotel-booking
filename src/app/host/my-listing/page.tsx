"use client";
import Image from "next/image";
import { useState } from "react";

const Req = () => {
   const [activeTab, setActiveTab] = useState("all");

   return (
      <div>
         <div className="container mx-auto mt-6 mb-16">
            <h5 className="text-[24px] font-semibold mb-6">My Listing</h5>
            <div>
               {/* Tabs Header */}
               <div className="overflow-x-auto border border-color rounded-full">
               <div className="flex justify-center min-w-[650px]">
                  <button
                     onClick={() => setActiveTab("all")}
                     className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${activeTab === "all"
                        ? "text-white bg-[#073A56]"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                  >
                     All
                  </button>
                  <button
                     onClick={() => setActiveTab("active")}
                     className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${activeTab === "active"
                        ? "text-white bg-[#073A56]"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                  >
                     Active
                  </button>
                  <button
                     onClick={() => setActiveTab("inactive")}
                     className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full whitespace-nowrap ${activeTab === "inactive"
                        ? "text-white bg-[#073A56]"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                  >
                     In Active
                  </button>
                  <button
                     onClick={() => setActiveTab("drafts")}
                     className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${activeTab === "drafts"
                        ? "text-white bg-[#073A56]"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                  >
                     Drafts
                  </button>
               </div>
               </div>

               {/* Tabs Content */}
               <div className="mt-6">
                  {activeTab === "all" && (
                     <section>

                        <div className="border-color-2 border rounded-[9px] flex justify-between items-center overflow-hidden">
                           <div className="overflow-x-auto w-full">
                              <table className="w-full min-w-[1200px]">
                                 <tr>
                                    <th className="bg-[#F8F3F3] w-[30px] rounded-tl-[9px]"></th>
                                    <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">SR. NO.</th>

                                    <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">LISTING NAME</th>
                                    <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">LISTING ID</th>
                                    <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">TYPE</th>
                                    <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">LOCATION</th>
                                    <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">LAST MODIFIED</th>
                                    <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3">STATUS</th>
                                    <th className="bg-[#F8F3F3] font-medium text-sm text-start whitespace-nowrap py-3 w-13">ACTION</th>
                                    <th className="bg-[#F8F3F3] w-[30px] rounded-tr-[9px]"></th>
                                 </tr>
                                 <tr>
                                    <td className="w-[30px]"></td>
                                    <td className="text-sm light-text-color py-3">01.</td>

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
                                    <td className="text-sm py-3">#23213</td>
                                    <td className="text-sm py-3">Home</td>
                                    <td className="text-sm py-3">Lebnon</td>
                                    <td className="text-sm py-3">12/sep/2025</td>
                                    <td className="py-3">
                                       <span className="text-xs text-[#038136] bg-[#CDE6D7] inline-flex py-1 px-4 rounded-full">Active</span>
                                    </td>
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
                                    <td className="text-sm py-3 border-t-1 border-color-2">#23213</td>
                                    <td className="text-sm py-3 border-t-1 border-color-2">Home</td>
                                    <td className="text-sm py-3 border-t-1 border-color-2">Lebnon</td>
                                    <td className="text-sm py-3 border-t-1 border-color-2">12/sep/2025</td>
                                    <td className="py-3 border-t-1 border-color-2">
                                       <span className="text-xs text-[#FFB743] bg-[#FFF1D9] inline-flex py-1 px-4 rounded-full">Draft</span>
                                    </td>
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
                                    <td className="text-sm py-3 border-t-1 border-color-2">#23213</td>
                                    <td className="text-sm py-3 border-t-1 border-color-2">Home</td>
                                    <td className="text-sm py-3 border-t-1 border-color-2">Lebnon</td>
                                    <td className="text-sm py-3 border-t-1 border-color-2">12/sep/2025</td>
                                    <td className="py-3 border-t-1 border-color-2">
                                       <span className="text-xs text-[#038136] bg-[#CDE6D7] inline-flex py-1 px-4 rounded-full">Active</span>
                                    </td>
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
                                    <td className="text-sm py-3 border-t-1 border-color-2">#23213</td>
                                    <td className="text-sm py-3 border-t-1 border-color-2">Home</td>
                                    <td className="text-sm py-3 border-t-1 border-color-2">Lebnon</td>
                                    <td className="text-sm py-3 border-t-1 border-color-2">12/sep/2025</td>
                                    <td className="py-3 border-t-1 border-color-2">
                                       <span className="text-xs text-[#D60012] bg-[#F7CCD0] inline-flex py-1 px-4 rounded-full">In Active</span>
                                    </td>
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
                  )}
                  {activeTab === "active" && (
                     <div className="p-6">
                        Active

                     </div>
                  )}
                  {activeTab === "inactive" && (
                     <div className="p-6">
                        In Active

                     </div>
                  )}

                  {activeTab === "drafts" && (
                     <div className="p-6">
                        Drafts

                     </div>
                  )}




               </div>
            </div>



         </div>
      </div>
   );
};

export default Req;
