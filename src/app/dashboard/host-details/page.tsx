"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import CreateWishlistModal from "@/components/modal/createWishlist";


const sections = [
   "photos",
   "overview",
   "amenities",
   "rules & policies",
   "calendar",
   "location",
   "reviews",
   
];

const Details = () => {
   const [activeSection, setActiveSection] = useState("photos");
   const [open, setOpen] = useState(false);
   const [showModal, WishListShowModal] = useState(false);
 

   // Smooth scroll handler
   const scrollToSection = (id: string) => {
      const element = document.getElementById(id);
      if (element) {
         const yOffset = -175; // Adjust this value to your sticky nav height + some spacing
         const yPosition = element.getBoundingClientRect().top + window.pageYOffset + yOffset;

         window.scrollTo({ top: yPosition, behavior: "smooth" });
         setActiveSection(id);
      }
   };

   useEffect(() => {
      const handleScroll = () => {
         let currentSection = activeSection;
         for (const section of sections) {
            const element = document.getElementById(section);
            if (element) {
               const rect = element.getBoundingClientRect();
               if (rect.top <= 100 && rect.bottom >= 100) {
                  currentSection = section;
                  break;
               }
            }
         }
         if (currentSection !== activeSection) {
            setActiveSection(currentSection);
         }
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
   }, [activeSection]);

   return (
      <div>
         <div className="container mx-auto">
            <div className="my-6">
               <Link className="w-[32px] h-[32px] inline-flex justify-center items-center rounded-full transition-colors duration-300 ease-in-out hover:bg-gray-200" href="/dashboard/home-host">
                  <Image
                     src="/chevron-arrow-black-left.svg"
                     alt="Icon"
                     width={10}
                     height={17}
                  />
               </Link>
            </div>
            <div className="flex justify-between gap-8 flex-col md:flex-row mb-6">
               <div>
                  <h2 className="text-[40px] lg:text-[50px] font-semibold leading-14 mb-1.5">
                     Private Room in Beirut
                  </h2>
                  <p className="text-[18px]">
                     Entire Unit in Beirut• 3 guests • 1 bedroom • 2 beds • 1 bathroom
                  </p>
               </div>
               <div className="flex gap-6">
                  <a
                     href="javascript://"
                     className="text-base underline flex items-center gap-1.5 hover:no-underline"
                  >
                     <Image src="/rating-star.svg" alt="Icon" width={20} height={20} />
                     <span>New</span>
                  </a>
                  <a
                     onClick={() => WishListShowModal(true)}
                     href="javascript://"
                     className="text-base underline flex items-center gap-1.5 hover:no-underline"
                  >
                     <Image
                        src="/heart-black-icon.svg"
                        alt="Icon"
                        width={20}
                        height={20}
                     />
                     <span>Save</span>
                  </a>
                  <a
                     href="javascript://"
                     className="text-base underline flex items-center gap-1.5 hover:no-underline"
                  >
                     <Image
                        src="/share-black-icon.svg"
                        alt="Icon"
                        width={20}
                        height={20}
                     />
                     <span>Share</span>
                  </a>
               </div>
            </div>

            {/* scroll to nav start */}
            <div className="flex flex-wrap gap-x-6 gap-y-0 md:gap-8 xl:gap-12 border-b-1 border-color-2 pt-4 mb-5 sticky top-22 bg-white z-10">
               {sections.map((section) => (
                  <button
                     key={section}
                     className={`text-base block pb-4 ${activeSection === section
                        ? "text-[#073a56] font-semibold border-b-0 sm:border-b-2"
                        : "light-text-color"
                        }`}
                     onClick={() => scrollToSection(section)}
                  >
                     {section.charAt(0).toUpperCase() + section.slice(1)}
                  </button>
               ))}
            </div>
            {/* scroll to nav end */}

            <section id="photos" className="photos">
               <div className="flex gap-1 sm:gap-4">
                  <div className="flex-1">
                     <div className="card">
                        <div>
                           <Image
                              className="rounded-tl-[16px] rounded-bl-[16px] w-full h-[200px] sm:h-[542px] object-cover object-center"
                              src="/product.png"
                              alt="Icon"
                              width={631}
                              height={513}
                           />
                        </div>
                     </div>
                  </div>
                  <div className="flex-1">
                     <div className="grid grid-cols-2 gap-1 sm:gap-4">
                        <div className="card">
                           <div>
                              <Image
                                 className="w-full h-[98px] sm:h-[263px] object-cover object-center"
                                 src="/product.png"
                                 alt="Icon"
                                 width={304}
                                 height={228}
                              />
                           </div>
                        </div>
                        <div className="card ">
                           <div>
                              <Image
                                 className="rounded-tr-[16px] w-full h-[98px] sm:h-[263px] object-cover object-center"
                                 src="/product.png"
                                 alt="Icon"
                                 width={304}
                                 height={228}
                              />
                           </div>
                        </div>
                        <div className="card">
                           <div>
                              <Image
                                 className="w-full h-[98px] sm:h-[263px] object-cover object-center"
                                 src="/product.png"
                                 alt="Icon"
                                 width={304}
                                 height={228}
                              />
                           </div>
                        </div>
                        <div className="card">
                           <div>
                              <Image
                                 className="rounded-br-[16px] w-full h-[98px] sm:h-[263px] object-cover object-center"
                                 src="/product.png"
                                 alt="Icon"
                                 width={304}
                                 height={228}
                              />
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </section>

            <div className="flex flex-col lg:flex-row gap-6 mt-6">
               {/* left content start */}
               <div className="my-6 flex-1">
                  <div className="flex flex-col lg:flex-row justify-between gap-6">
                     <div className="flex flex-1 gap-2">
                        <div>
                           <Image
                              className="rounded-full"
                              src="/profile.png"
                              alt="Icon"
                              width={70}
                              height={70}
                           />
                        </div>
                        <div>
                           <p className="text-base light-text-color">Hosted by</p>
                           <h6 className="text-lg font-semibold">Selena Doberm</h6>
                           <p className="text-sm font-semibold light-text-color">
                              5 years hosting
                           </p>
                        </div>
                     </div>

                      <div>
                           <a
                              className="bg-[#EBEBEB] dark-text-color h-[56px] px-10 flex rounded-[9px] justify-center items-center transition-colors duration-300 ease-in-out hover:bg-gray-200"
                              href="javascript://"
                           >
                              Message Host
                           </a>
                        </div>
                  </div>
                  <div className="border-t-1 border-color-2 mt-4 mb-7"></div>

                  <section id="overview">
                     <h6 className="text-[20px] font-bold mb-6">Description</h6>
                     <p className="text-base leading-6">
                        Donec posuere elementum leo, id sollicitudin felis scelerisque
                        vel. Duis sollicitudin ornare arcu vestibulum pretium. Sed ac
                        velit eu dolor accumsan porttitor. Quisque eget bibendum ex.
                        Nullam lobortis a quam in sagittis. Phasellus dui turpis,
                        consequat non accumsan et, ultrices ut nulla. Phasellus
                        consectetur mi nisi, ut pharetra odio tristique in. Etiam eget
                        eros ac odio scelerisque mollis at et erat. Nunc id sapien sit
                        amet ex interdum elementum ac sed libero.
                     </p>
                     <div className="mt-4">
                        <a
                           className="text-base font-semibold underline flex gap-3 items-center hover:no-underline"
                           href="javascript://"
                        >
                           Read More{" "}
                           <i>
                              <Image
                                 src="/arrow-down-black-icon.svg"
                                 alt="Icon"
                                 width={12}
                                 height={9}
                              />
                           </i>{" "}
                        </a>
                     </div>
                  </section>
                  <div className="border-t-1 border-color-2 mt-4 mb-7"></div>

                  <section id="amenities">
                     <h6 className="text-[20px] font-bold mb-6">Amenities</h6>

                     <div className="grid grid-cols-2 grid-rows-3 gap-9 pl-4">
                        <div className="flex items-center gap-3">
                           <i>
                              <Image
                                 src="/kitchen-black-icon.svg"
                                 alt="Icon"
                                 width={17}
                                 height={17}
                              />
                           </i>
                           <p>Kitchen</p>
                        </div>

                        <div className="flex items-center gap-3">
                           <i>
                              <Image
                                 src="/wifi-black-icon.svg"
                                 alt="Icon"
                                 width={20}
                                 height={14}
                              />
                           </i>
                           <p>Free Wireless Internet</p>
                        </div>

                        <div className="flex items-center gap-3">
                           <i>
                              <Image
                                 src="/machine-black-icon.svg"
                                 alt="Icon"
                                 width={20}
                                 height={22}
                              />
                           </i>
                           <p>Washing Machine</p>
                        </div>

                        <div className="flex items-center gap-3">
                           <i>
                              <Image
                                 src="/pool-black-icon.svg"
                                 alt="Icon"
                                 width={20}
                                 height={18}
                              />
                           </i>
                           <p>Pool</p>
                        </div>

                        <div className="flex items-center gap-3">
                           <i>
                              <Image
                                 src="/tv-black-icon.svg"
                                 alt="Icon"
                                 width={20}
                                 height={19}
                              />
                           </i>
                           <p>Television</p>
                        </div>

                        <div className="flex items-center gap-3">
                           <i>
                              <Image
                                 src="/bbq-black-icon.svg"
                                 alt="Icon"
                                 width={17}
                                 height={24}
                              />
                           </i>
                           <p>Barbecue</p>
                        </div>
                     </div>
                     <div className="mt-8">
                        <a
                           className="text-base font-semibold underline flex gap-3 items-center hover:no-underline"
                           href="javascript://"
                        >
                           Show All Amenities{" "}
                           <i>
                              <Image
                                 src="/arrow-down-black-icon.svg"
                                 alt="Icon"
                                 width={12}
                                 height={9}
                              />
                           </i>{" "}
                        </a>
                     </div>
                     <div className="border-t-1 border-color-2 mt-4 mb-7"></div>

                     <div className="space-y-5">
                        <div className="flex items-center gap-4">
                           <i className="w-[20px] text-center">
                              <Image
                                 src="/checkin-black-icon.svg"
                                 alt="Icon"
                                 width={21}
                                 height={20}
                              />
                           </i>
                           <div>
                              <p className="font-bold">Check-in</p>
                              <p className="text-sm light-text-color mt-1.5">
                                 From 15:00 to 18:00
                              </p>
                              <p className="text-sm light-text-color">
                                 You’ll need to let the property know in advance what time
                                 you’ll arrive.
                              </p>
                           </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <i className="w-[20px] text-center">
                              <Image
                                 src="/checkout-black-icon.svg"
                                 alt="Icon"
                                 width={21}
                                 height={20}
                              />
                           </i>
                           <div>
                              <p className="font-bold">Check-out</p>
                              <p className="text-sm light-text-color mt-1.5">
                                 From 8:00 to 11:00
                              </p>
                           </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <i className="w-[20px] text-center">
                              <Image
                                 src="/cancel-black-icon.svg"
                                 alt="Icon"
                                 width={17}
                                 height={20}
                              />
                           </i>
                           <div>
                              <p className="font-bold">Cancellation</p>
                              <p className="text-sm light-text-color mt-1.5">
                                 Full refund before 24 hours.
                              </p>
                           </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <i className="w-[20px] text-center">
                              <Image
                                 src="/smoke-black-icon.svg"
                                 alt="Icon"
                                 width={22}
                                 height={21}
                              />
                           </i>
                           <div>
                              <p className="font-bold">Smoking</p>
                              <p className="text-sm light-text-color mt-1.5">
                                 Smoking not allowed
                              </p>
                           </div>
                        </div>
                        <div className="flex items-center gap-4">
                           <i className="w-[20px] text-center">
                              <Image
                                 src="/foot-black-icon.svg"
                                 alt="Icon"
                                 width={22}
                                 height={21}
                              />
                           </i>
                           <div>
                              <p className="font-bold">Pets</p>
                              <p className="text-sm light-text-color mt-1.5">
                                 Pets are not allowed
                              </p>
                           </div>
                        </div>
                     </div>
                  </section>
                  <div className="border-t-1 border-color-2 mt-4 mb-7"></div>
                  <section id="calendar">
                     <h6 className="text-[20px] font-bold mb-6">Calendar</h6>
                     <div>
                        <Image
                           className="w-full"
                           src="/cal-dummy.png"
                           alt="Icon"
                           width={847}
                           height={330}
                        />
                     </div>
                  </section>
               </div>
               {/* left content end */}

               {/* right sidebar start */}
               <div className="sticky top-50">
                  <div className="w-full xl:w-[413px] p-[32px] shadow-[0px_2px_20px_0px_#0000001F] rounded-[24px]">
                     <p className="text-lg mb-4">
                        <strong className="text-[24px] font-semibold text-[#073A56]">
                           $3,333
                        </strong>{" "}
                        for 2 nights
                     </p>
                     <div className="rounded-[12px] border border-color-2 p-6">
                        <div className="flex justify-between border-b-1 border-color-2 pb-4 mb-4 px-4">
                           <div>
                              <p className="flex gap-4 text-base">
                                 Check-in{" "}
                                 <Image
                                    src="/calender-black-icon-2.svg"
                                    alt="Icon"
                                    width={20}
                                    height={20}
                                 />{" "}
                              </p>
                              <p className="text-base mt-2.5">16/07/2025</p>
                           </div>

                           <div className="border-l-1 border-color-2 pl-4">
                              <p className="flex gap-4 text-base">
                                 Check-out{" "}
                                 <Image
                                    src="/calender-black-icon-2.svg"
                                    alt="Icon"
                                    width={20}
                                    height={20}
                                 />{" "}
                              </p>
                              <p className="text-base mt-2.5">18/07/2025</p>
                           </div>
                        </div>
                        <div>
                           <p className="flex gap-4 text-lg">Guests</p>
                           <p className="text-base mt-2">2 adults</p>
                        </div>
                     </div>
                     <div className="mt-8">
                        <a className="primary-btn w-full block" href="javascript://">
                           Request to Book
                        </a>
                     </div>
                  </div>
 
               </div>
               {/* right sidebar end */}
            </div>

            <div>
               <div className="border-t-1 border-color-2 mt-4 mb-7"></div>
               <section id="location">
                  <h6 className="text-[20px] font-bold mb-6">Location</h6>
                  <div className="rounded-[16px] overflow-hidden">
                     <iframe
                        className="border-0 w-full h-[420px]"
                        src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d2965.0824050173574!2d-93.63905729999999!3d41.998507000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sWebFilings%2C+University+Boulevard%2C+Ames%2C+IA!5e0!3m2!1sen!2sus!4v1390839289319"
                        width="100%"
                        height="100%"
                        title="Location Map"
                     ></iframe>
                  </div>
               </section>
 
 
            </div>
         </div>

   
         <CreateWishlistModal open={showModal} onClose={() => WishListShowModal(false)} /> 
      </div>
   );
};

export default Details;
