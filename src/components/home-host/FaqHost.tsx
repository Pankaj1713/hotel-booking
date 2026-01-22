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

const FaqHost = () => {
  // First answer open by default
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div>
      <h2 className="text-center text-[40px] font-semibold leading-1.2 mb-10">
        Frequently Asked Questions
      </h2>
      <div className="space-y-5">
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
                  <Image
                    src="/minus-icon.png"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
                ) : (
                  <Image
                    src="/plus-icon.png"
                    alt="Icon"
                    width={16}
                    height={16}
                  />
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
    </div>
  );
};

export default FaqHost;
