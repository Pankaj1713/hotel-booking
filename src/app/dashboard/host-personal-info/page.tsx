"use client";
import Image from "next/image";
import Link from "next/link"; 
import { useState, useRef, useEffect } from "react";
import DeActAcModal from "@/components/modal/deActAc"

const Listing = () => {
   const [open, setOpen] = useState(false);
   const [showModal, DeActAcShowModal] = useState(false);
   const [isOpen, setIsOpen] = useState(false);
   const dropdownRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
         if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
            setIsOpen(false);
         }
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
   }, []);
   return (
      <div>

         <div className="container mx-auto">
            <div className="mt-6 mb-16">
               <div className="mb-4">
                  <Link className="w-[32px] h-[32px] inline-flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out hover:bg-gray-200" href="/dashboard/host-my-account">
                     <Image
                        src="/chevron-arrow-black-left.svg"
                        alt="Icon"
                        width={10}
                        height={17}
                     />
                  </Link>
               </div>
               <div className="flex justify-between items-center">
                  <h6 className="text-[24px] font-semibold"> Personal Info</h6>
                  <div className="relative" ref={dropdownRef}>
                     <a
                        onClick={() => setIsOpen(!isOpen)}
                        href="javascript:void(0)"
                        className="w-8 h-8 hover:bg-gray-100 flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out"
                     >
                        <span className="block space-y-0.5">
                           <span className="block w-1 h-1 bg-[#353535] rounded-full"></span>
                           <span className="block w-1 h-1 bg-[#353535] rounded-full"></span>
                           <span className="block w-1 h-1 bg-[#353535] rounded-full"></span>
                        </span>
                     </a>
                     {isOpen && (
                        <div className="rounded-[16px] shadow-[4px_0px_24px_0px_#0000001F] absolute right-0 mt-2 min-w-[322px] bg-white border border-gray-200 z-20">
                           <a onClick={() => DeActAcShowModal(true)} href="#" className="block p-6 whitespace-nowrap hover:!text-red-600">
                              De-activate Account
                           </a>

                        </div>
                     )}
                  </div>
               </div>
               <section className="mt-8">
                  <div className="flex flex-col md:flex-row gap-8">
                     <div className="w-full md:max-w-[305px]">
                        <div className="border border-color rounded-[16px] p-[20px]">
                           <div className="flex justify-center">

                              <Image
                                 className="object-cover object-center rounded-full"
                                 src="/profile.png"
                                 alt="Icon"
                                 width={100}
                                 height={100}
                              />
                           </div>
                           <span className="outline-btn flex-col justify-center relative mt-5">
                              <span>Update Profile Picture</span>
                              <input className="absolute top-0 bottom-0 left-0 right-0 opacity-0 cursor-pointer" type="file" />
                           </span>
                        </div>
                     </div>
                     <div className="flex-1">
                        <div className="form-group">
                           <label className="text-base font-semibold mb-2 block">Name</label>
                           <input className="form-control" type="text" value="John Doe" />
                        </div>
                        <div className="form-group mt-6">
                           <label className="text-base font-semibold mb-2 block">Email Address</label>
                           <div className="relative">
                              <input className="form-control padding-right" type="text" value="johndoe123@gmail.com" />
                              <span className="absolute right-4 top-0 bottom-0 m-auto w-[17px] h-[17px]">
                                 <Image
                                    src="/verified-blue-tick-icon.svg"
                                    alt="Icon"
                                    width={17}
                                    height={17}
                                 />
                              </span>
                           </div>
                        </div>
                        <div className="form-group mt-6">
                           <label className="text-base font-semibold mb-2 block">Phone No.</label>
                           <div className="relative">
                              <input className="form-control padding-right" type="text" value="+961- 92490203943" />
                              <span className="absolute right-4 top-0 bottom-0 m-auto w-[17px] h-[17px]">
                                 <Image
                                    src="/verified-blue-tick-icon.svg"
                                    alt="Icon"
                                    width={17}
                                    height={17}
                                 />
                              </span>
                           </div>
                        </div>
                        <div className="form-group mt-6">
                           <label className="text-base font-semibold mb-2 block">Emergency Contact</label>
                           <div className="relative">
                              <input className="form-control padding-right" type="text" value="+961- 92490203943" />
                              <span className="absolute right-4 top-0 bottom-0 m-auto w-[17px] h-[17px]">
                                 <Image
                                    src="/verified-blue-tick-icon.svg"
                                    alt="Icon"
                                    width={17}
                                    height={17}
                                 />
                              </span>
                           </div>
                        </div>
                        <div className="form-group mt-6">
                           <label className="text-base font-semibold mb-2 block">Documennt</label>
                           <div className="relative">
                              <div className="border-color-2 border p-4 rounded-[9px]">
                                 <Image
                                    src="/image10.png"
                                    alt="Icon"
                                    width={140}
                                    height={90}
                                 />
                              </div>
                              <span className="absolute right-4 top-0 bottom-0 m-auto w-[17px] h-[17px]">
                                 <Image
                                    src="/verified-blue-tick-icon.svg"
                                    alt="Icon"
                                    width={17}
                                    height={17}
                                 />
                              </span>
                           </div>
                        </div>
                        <div className="text-center mt-8">
                           <a className="primary-btn w-[322px]" href="javascript://">Save Changes</a>
                        </div>
                     </div>
                  </div>
               </section>

            </div>
         </div>
         <DeActAcModal open={showModal} onClose={() => DeActAcShowModal(false)} />
      </div>
   );
};

export default Listing;
