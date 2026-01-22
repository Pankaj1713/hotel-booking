"use client";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

type FAQItem = {
  question: string;
  answer: string;
};

const faqData: FAQItem[] = [
  {
    question: "What is Next.js?",
    answer:
      "Next.js is a React framework that enables server-side rendering and generating static websites for React based web applications.",
  },
  {
    question: "How do I create a new page in Next.js?",
    answer:
      "You create a new file inside the 'pages' directory. Each file corresponds to a route based on its filename.",
  },
  {
    question: "Can I use CSS frameworks with Next.js?",
    answer:
      "Yes, Next.js supports Tailwind CSS, CSS Modules, styled-components, and many other styling solutions.",
  },
  {
    question: "What is Next.js?",
    answer:
      "Next.js is a React framework that enables server-side rendering and generating static websites for React based web applications.",
  },
];

const Saved = () => {
  const [activeTab, setActiveTab] = useState("properties");

  // First answer open by default
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      <div className="container mx-auto mt-6 mb-16">
        <h5 className="text-[24px] font-semibold mb-6">Saved</h5>
        <div>
          {/* Tabs Header */}
          <div className="flex justify-center border border-color rounded-full">
            <button
              onClick={() => setActiveTab("properties")}
              className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${
                activeTab === "properties"
                  ? "text-white bg-[#073A56]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Properties
            </button>
            <button
              onClick={() => setActiveTab("shorts")}
              className={`px-6 py-3 font-medium transition-all duration-300 flex-1 rounded-full ${
                activeTab === "shorts"
                  ? "text-white bg-[#073A56]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Shorts
            </button>
          </div>

          {/* Tabs Content */}
          <div className="mt-6">
            {activeTab === "properties" && (
              <div>
                <div className="grid grid-cols-1  sm:grid-cols-2 xl:grid-cols-4 gap-5">
                  <Link
                    href="/saved-individual"
                    className="card cursor-pointer block"
                  >
                    <div>
                      <Image
                        className="rounded-[16px] w-full h-[197px] object-cover object-center"
                        src="/product.png"
                        alt="Icon"
                        width={304}
                        height={228}
                      />
                    </div>
                    <h4 className="text-[20px] font-semibold mt-3">Beirut</h4>
                    <p className="text-sm light-text-color mt-2">4 saved</p>
                  </Link>
                  <Link
                    href="/saved-individual"
                    className="card cursor-pointer block"
                  >
                    <div>
                      <Image
                        className="rounded-[16px] w-full h-[197px] object-cover object-center"
                        src="/product.png"
                        alt="Icon"
                        width={304}
                        height={228}
                      />
                    </div>
                    <h4 className="text-[20px] font-semibold mt-3">Beirut</h4>
                    <p className="text-sm light-text-color mt-2">4 saved</p>
                  </Link>
                  <Link
                    href="/saved-individual"
                    className="card cursor-pointer block"
                  >
                    <div>
                      <Image
                        className="rounded-[16px] w-full h-[197px] object-cover object-center"
                        src="/product.png"
                        alt="Icon"
                        width={304}
                        height={228}
                      />
                    </div>
                    <h4 className="text-[20px] font-semibold mt-3">Beirut</h4>
                    <p className="text-sm light-text-color mt-2">4 saved</p>
                  </Link>
                </div>
              </div>
            )}
            {activeTab === "shorts" && (
              <div>
                <div className="flex flex-col lg:flex-row gap-5">
                  <div className="card relative overflow-hidden flex-1">
                    <div>
                      <Image
                        className="w-full h-[520px] object-cover object-center rounded-[16px]"
                        src="/product.png"
                        alt="Icon"
                        width={305}
                        height={520}
                      />
                    </div>
                    <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
                      <div className="flex items-center gap-2 absolute left-4 bottom-4">
                        <div>
                          <Image
                            className="w-[40px] h-[40px] object-cover object-center rounded-full"
                            src="/product.png"
                            alt="Icon"
                            width={40}
                            height={40}
                          />
                        </div>
                        <div>
                          <h6 className="text-base font-semibold text-white">
                            Seaside Serenity Villa
                          </h6>
                          <p className="text-sm text-white gap-0.5 flex items-center">
                            <i>
                              <Image
                                className="w-[17px] h-[14px]"
                                src="/eye-icon.svg"
                                alt="Icon"
                                width={17}
                                height={14}
                              />
                            </i>
                            <span></span> 600 views{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card relative overflow-hidden flex-1">
                    <div>
                      <Image
                        className="w-full h-[520px] object-cover object-center rounded-[16px]"
                        src="/product.png"
                        alt="Icon"
                        width={305}
                        height={520}
                      />
                    </div>
                    <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
                      <div className="flex items-center gap-2 absolute left-4 bottom-4">
                        <div>
                          <Image
                            className="w-[40px] h-[40px] object-cover object-center rounded-full"
                            src="/product.png"
                            alt="Icon"
                            width={40}
                            height={40}
                          />
                        </div>
                        <div>
                          <h6 className="text-base font-semibold text-white">
                            Seaside Serenity Villa
                          </h6>
                          <p className="text-sm text-white gap-0.5 flex items-center">
                            <i>
                              <Image
                                className="w-[17px] h-[14px]"
                                src="/eye-icon.svg"
                                alt="Icon"
                                width={17}
                                height={14}
                              />
                            </i>
                            <span></span> 600 views{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card relative overflow-hidden flex-1">
                    <div>
                      <Image
                        className="w-full h-[520px] object-cover object-center rounded-[16px]"
                        src="/product.png"
                        alt="Icon"
                        width={305}
                        height={520}
                      />
                    </div>
                    <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
                      <div className="flex items-center gap-2 absolute left-4 bottom-4">
                        <div>
                          <Image
                            className="w-[40px] h-[40px] object-cover object-center rounded-full"
                            src="/product.png"
                            alt="Icon"
                            width={40}
                            height={40}
                          />
                        </div>
                        <div>
                          <h6 className="text-base font-semibold text-white">
                            Seaside Serenity Villa
                          </h6>
                          <p className="text-sm text-white gap-0.5 flex items-center">
                            <i>
                              <Image
                                className="w-[17px] h-[14px]"
                                src="/eye-icon.svg"
                                alt="Icon"
                                width={17}
                                height={14}
                              />
                            </i>
                            <span></span> 600 views{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card relative overflow-hidden flex-1">
                    <div>
                      <Image
                        className="w-full h-[520px] object-cover object-center rounded-[16px]"
                        src="/product.png"
                        alt="Icon"
                        width={305}
                        height={520}
                      />
                    </div>
                    <div className="bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.4)_100%)] absolute top-0 left-0 right-0 bottom-0 z-10">
                      <div className="flex items-center gap-2 absolute left-4 bottom-4">
                        <div>
                          <Image
                            className="w-[40px] h-[40px] object-cover object-center rounded-full"
                            src="/product.png"
                            alt="Icon"
                            width={40}
                            height={40}
                          />
                        </div>
                        <div>
                          <h6 className="text-base font-semibold text-white">
                            Seaside Serenity Villa
                          </h6>
                          <p className="text-sm text-white gap-0.5 flex items-center">
                            <i>
                              <Image
                                className="w-[17px] h-[14px]"
                                src="/eye-icon.svg"
                                alt="Icon"
                                width={17}
                                height={14}
                              />
                            </i>
                            <span></span> 600 views{" "}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Saved;
