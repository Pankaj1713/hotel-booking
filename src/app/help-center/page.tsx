"use client";
import Image from "next/image";
import { useState } from "react";

type FAQItem = {
   question: string;
   answer: string;
};

const faqData: FAQItem[] = [
   {
      question: "What is Next.js?",
      answer: "Next.js is a React framework that enables server-side rendering and generating static websites for React based web applications.",
   },
   {
      question: "How do I create a new page in Next.js?",
      answer: "You create a new file inside the 'pages' directory. Each file corresponds to a route based on its filename.",
   },
   {
      question: "Can I use CSS frameworks with Next.js?",
      answer: "Yes, Next.js supports Tailwind CSS, CSS Modules, styled-components, and many other styling solutions.",
   },
   {
      question: "What is Next.js?",
      answer: "Next.js is a React framework that enables server-side rendering and generating static websites for React based web applications.",
   }
];


const Req = () => {
   const [activeTab, setActiveTab] = useState("guest");

   // First answer open by default
   const [activeIndex, setActiveIndex] = useState<number | null>(0);
   
   const toggleIndex = (index: number) => {
      setActiveIndex(activeIndex === index ? null : index);
   };



   return (
      <div>
         <div className="container mx-auto mt-6 mb-16">
            <h5 className="text-[24px] font-semibold mb-6">Help Center</h5>
            <div>
               {/* Tabs Header */}
               <div className="flex justify-center border border-color rounded-full">
                  <button
                     onClick={() => setActiveTab("guest")}
                     className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${activeTab === "guest"
                        ? "text-white bg-[#073A56]"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                  >
                     Guest
                  </button>
                  <button
                     onClick={() => setActiveTab("host")}
                     className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${activeTab === "host"
                        ? "text-white bg-[#073A56]"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                  >
                     Host
                  </button>

               </div>

               {/* Tabs Content */}
               <div className="mt-6">
                  {activeTab === "guest" && (
                     <div className="space-y-5">
                        {faqData.map((item, index: number) => (
                           <div key={index} className="border border-color rounded-[12px] p-6 bg-white">
                              <button
                                 onClick={() => toggleIndex(index)}
                                 className="w-full text-left flex justify-between items-center font-semibold text-lg"
                                 aria-expanded={activeIndex === index}
                                 type="button"
                              >
                                 {item.question}
                                 <span className="ml-2 text-[16px] select-none">
                                    {activeIndex === index ? <Image src="/minus-icon.png" alt="Icon" width={16} height={16} /> : <Image src="/plus-icon.png" alt="Icon" width={16} height={16} />}
                                 </span>
                              </button>
                              <div
                                 className={`transition-all duration-500 ease-in-out overflow-hidden`}
                                 style={{
                                    maxHeight: activeIndex === index ? "200px" : "0px",
                                    opacity: activeIndex === index ? 1 : 0,
                                 }}
                              >
                                 <p className="mt-4 text-lg leading-6 light-text-color">
                                    {item.answer}
                                 </p>
                              </div>
                           </div>
                        ))}
                     </div>
                  )}
                  {activeTab === "host" && (
                     <div className="p-6">
                        <h2 className="text-2xl font-bold mb-4">Host Content</h2>
                        <p className="text-gray-600">
                           This is the host tab content. Add your host-related components here.
                        </p>
                     </div>
                  )}

               </div>
            </div>

            <div className="rounded-[20px] p-[32px] bg-[#038136] mt-10">
               <div className="flex flex-col sm:flex-row items-center gap-6">
                  <div className="flex-1">
                     <h4 className="text-white font-semibold text-[24px]">Still have questions?</h4>
                     <p className="text-white max-w-[540px] mt-3.5 leading-6">Fusce sodales lorem odio, at iaculis est vehicula quis. Etiam tempus massa odio, vitae lacinia orci blandit sed.</p>
                  </div>
                  <div>
                      <div>
                           <a
                              className="bg-white dark-text-color h-[56px] px-10 flex rounded-[9px] justify-center items-center transition-colors duration-300 ease-in-out hover:bg-gray-200"
                              href="javascript://"
                           >
                              Contact Us
                           </a>
                        </div>
                  </div>
               </div>
            </div>

         </div>
      </div>
   );
};

export default Req;
