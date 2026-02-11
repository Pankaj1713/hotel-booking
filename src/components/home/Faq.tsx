"use client";

import { useState } from "react";
import Image from "next/image";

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

const Faq = () => {
  // First answer open by default
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      <h2 className="text-center text-[32px] md:text-[40px] text-[#073A56] font-bold leading-tight mb-10">
        Frequently Asked Questions
      </h2>

      {/* NEW ATTRACTIVE COMING SOON UI */}
      <div className="relative">
        {/* Ghost/Skeleton List */}
        <div className="space-y-4 filter blur-[1px] opacity-40 select-none pointer-events-none">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="border border-gray-200 rounded-2xl p-6 bg-gray-50/50 flex justify-between items-center"
            >
              <div className="h-4 bg-gray-300 rounded w-2/3"></div>
              <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
            </div>
          ))}
        </div>

        {/* Floating Announcement Card */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/80 backdrop-blur-md border border-white shadow-2xl rounded-3xl p-8 text-center max-w-sm transform hover:scale-105 transition-transform duration-300">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-[#073A56] animate-spin-slow"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-[#073A56] mb-2">
              Answers Incoming
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              We're curating the most important details for your stay. This
              section will be live very soon!
            </p>
          </div>
        </div>
      </div>

      {/* ORIGINAL ACCORDION (Commented Out) */}
      {/* <div className="space-y-5">
      {faqData.map((item, index: number) => (
        <div
          key={index}
          className="border border-color rounded-[12px] p-6 bg-white"
        >
          <button
            onClick={() => toggleIndex(index)}
            className="w-full text-left flex justify-between items-center font-semibold text-lg"
            aria-expanded={activeIndex === index}
            type="button"
          >
            {item.question}
            <span className="ml-2 text-[16px] select-none">
              {activeIndex === index ? (
                <Image src="/minus-icon.png" alt="Icon" width={16} height={16} />
              ) : (
                <Image src="/plus-icon.png" alt="Icon" width={16} height={16} />
              )}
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
    */}
    </div>
  );
};

export default Faq;
