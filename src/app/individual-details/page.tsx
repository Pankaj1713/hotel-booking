"use client";
import Image from "next/image";


const Listing = () => {

   return (
      <div>

         <div className="container mx-auto">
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
                        <div className="space-y-4 mt-6">
                           <p className="font-medium flex items-center gap-1.5">
                              <i className="w-[23px] flex justify-center"> <Image
                                 src="/star.svg"
                                 alt="Icon"
                                 width={23}
                                 height={22}
                              />
                              </i>
                              <span className="pt-1">26 Reviews</span>

                           </p>
                           <p className="font-medium flex items-center gap-1.5">
                              <i className="w-[23px] flex justify-center">
                                 <Image
                                    src="/verified-blue-icon.svg"
                                    alt="Icon"
                                    width={18}
                                    height={22}
                                 /></i> <span className="pt-1">Identity verified</span>
                           </p>
                           <p className="font-medium flex items-center gap-1.5">
                              <i className="w-[23px] flex justify-center">
                                 <Image
                                    src="/badge-blue-icon.svg"
                                    alt="Icon"
                                    width={10}
                                    height={20}
                                 />
                              </i>
                              <span className="pt-1">Superhost</span>
                           </p>

                        </div>
                        <div className="border-t-1 border-color my-6"></div>
                        <div>
                           <h6 className="text-base font-bold">James Confirmed</h6>
                           <div className="space-y-4 mt-4">
                              <p className="font-medium flex items-center gap-1.5">
                                 <i className="w-[23px] flex justify-center"> <Image
                                    src="/circle-tick-blue-icon.svg"
                                    alt="Icon"
                                    width={24}
                                    height={24}
                                 />
                                 </i>
                                 <span className="pt-1">Identity</span>

                              </p>
                              <p className="font-medium flex items-center gap-1.5">
                                 <i className="w-[23px] flex justify-center"> <Image
                                    src="/circle-tick-blue-icon.svg"
                                    alt="Icon"
                                    width={24}
                                    height={24}
                                 />
                                 </i> <span className="pt-1">Email address</span>
                              </p>
                              <p className="font-medium flex items-center gap-1.5">
                                 <i className="w-[23px] flex justify-center"> <Image
                                    src="/circle-tick-blue-icon.svg"
                                    alt="Icon"
                                    width={24}
                                    height={24}
                                 />
                                 </i>
                                 <span className="pt-1">Phone number</span>
                              </p>

                           </div>
                        </div>

                     </div>
                  </div>
                  <div className="flex-1">
                     <div className="border border-color rounded-[16px] p-[20px]">
                        <h4 className="text-[32px] font-semibold">Hi, I’m James</h4>
                        <p className="light-text-color text-[20px] mt-4">Joined in July 2020</p>
                        <div className="border-t-1 border-color my-6"></div>
                        <h5 className="text-lg font-semibold mb-4">About</h5>
                        <p className="light-text-color leading-6">“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus dapibus orci eget nunc dapibus feugiat. Nulla facilisis tempus risus. Curabitur viverra libero dui, quis blandit nulla dignissim in. Ut quis est vitae dolor molestie porttitor. Donec commodo scelerisque sem, eget convallis mauris tincidunt sit amet. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Morbi sit amet lorem ac velit pellentesque commodo non sit amet nunc. Curabitur fermentum lorem sit amet pellentesque efficitur. Maecenas sit amet augue non turpis accumsan tempus. Praesent et est vitae urna blandit venenatis.”</p>
                        <div className="border-t-1 border-color my-6"></div>

                           <div className="space-y-4 mt-6">
                            <p className="font-medium flex items-center gap-4">
                              <i className="w-[23px] flex justify-center"> <Image
                                 src="/address-blue-icon.svg"
                                 alt="Icon"
                                 width={22}
                                 height={20}
                              />
                              </i>
                              <span className="pt-1">New York City, USA</span>

                           </p>
                           <p className="font-medium flex items-center gap-4">
                              <i className="w-[23px] flex justify-center">
                                 <Image
                                    src="/globe-blue-icon.svg"
                                    alt="Icon"
                                    width={20}
                                    height={20}
                                 /></i> <span>English</span>
                           </p>
                         

                        </div>



                     </div>
                  </div>
               </div>
            </section>
            <section className="mt-12">
               <h6 className="flex text-[20px] font-bold mb-6 gap-3">
                  Reviews -{" "}
                  <span className="font-normal flex items-center gap-1.5">
                     <Image src="/rating-star.svg" alt="Icon" width={24} height={23} />
                     <span>4.5 (150)</span>
                  </span>
               </h6>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {[...Array(4)].map((_, i) => (
                     <div
                        key={i}
                        className="rounded-[16px] border border-color p-8 gap-10"
                     >
                        <div>
                           <div className="flex items-center gap-3">
                              <div>
                                 <Image
                                    className="rounded-full w-[40px] h-[40px] object-cover object-center"
                                    src="/profile.png"
                                    alt="Icon"
                                    width={40}
                                    height={40}
                                 />
                              </div>
                              <div>
                                 <h6>William</h6>
                                 <div className="flex items-center gap-2.5">
                                    <div className="flex gap-1 mt-1">
                                       {[...Array(5)].map((_, j) => (
                                          <span key={j}>
                                             <Image
                                                src="/rating-star.svg"
                                                alt="Icon"
                                                width={18}
                                                height={18}
                                             />
                                          </span>
                                       ))}
                                    </div>
                                    <p className="text-sm pt-1">5.0 • July 2025</p>
                                 </div>
                              </div>
                           </div>
                           <div>
                              <p className="light-text-color text-sm mt-4">
                                 Nunc tempus vulputate fringilla. Aenean quis felis quis
                                 nulla aliquet dapibus iaculis nec lorem. Nullam vel est
                                 non purus aliquam pretium eget sit amet nulla.
                              </p>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </section>
            <section className="mt-12">
               <div className="flex justify-between items-center mb-8">
                  <h2 className="text-[20px] font-bold">James Listing</h2>
                  <div className="sm:flex gap-2 hidden">
                     <a
                        className="flex justify-center items-center w-[48px] h-[48px] bg-[#073A56] rounded-[9px] transition-colors duration-300 ease-in-out hover:bg-[#08548a]"
                        href="javascript://"
                     >
                        <Image
                           src="/arrow-snav-white-left.svg"
                           alt="Icon"
                           width={16}
                           height={13}
                        />
                     </a>
                     <a
                        className="flex justify-center items-center w-[48px] h-[48px] bg-[#073A56] rounded-[9px] transition-colors duration-300 ease-in-out hover:bg-[#08548a]"
                        href="javascript://"
                     >
                        <Image
                           src="/arrow-snav-white-right.svg"
                           alt="Icon"
                           width={16}
                           height={13}
                        />
                     </a>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-16">
                  {[...Array(4)].map((_, i) => (
                     <div
                        key={i}
                        className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden"
                     >
                        <div className="relative">
                           <a
                              className="w-[32px] h-[32px] rounded-full bg-white absolute top-5 right-5 bg-[url('/heart-icon.svg')] bg-center bg-no-repeat bg-size-[19px]"
                              href="javascript://"
                           ></a>
                           <Image
                              src="/product.png"
                              alt="Icon"
                              width={305}
                              height={220}
                              className="w-full"
                           />
                        </div>
                        <div className="p-4">
                           <div className="space-y-2">
                              <h4 className="text-base font-semibold cursor-pointer hover:underline">
                                 Seaside Serenity Villa
                              </h4>
                              <p className="flex items-center gap-1.5">
                                 <i>
                                    <Image
                                       src="/star-icon.svg"
                                       alt="Icon"
                                       width={16}
                                       height={16}
                                    />
                                 </i>
                                 <span className="text-sm">4.5 (150)</span>
                              </p>
                              <p className="flex items-center gap-1.5">
                                 <i>
                                    <Image
                                       src="/location2-icon.svg"
                                       alt="Icon"
                                       width={12}
                                       height={15}
                                    />
                                 </i>{" "}
                                 <span>Beirut, Lebanon, Middle East</span>{" "}
                              </p>
                           </div>
                           <div className="flex justify-between mt-6">
                              <p className="primary-text-color">
                                 <strong>$100</strong>/night
                              </p>
                              <a
                                 className="flex gap-1.5 items-center"
                                 href="javascript://"
                              >
                                 <span className="underline hover:no-underline">
                                    View Details
                                 </span>{" "}
                                 <i>
                                    <Image
                                       src="/arrow-right-icon.svg"
                                       alt="Icon"
                                       width={16}
                                       height={13}
                                    />
                                 </i>
                              </a>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            </section>
         </div>


      </div>
   );
};

export default Listing;
