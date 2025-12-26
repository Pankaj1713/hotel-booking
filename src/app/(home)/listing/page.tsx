"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import FilterModal from "@/components/modal/filter";

const Listing = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const filterRef = useRef<HTMLDivElement>(null);

  // Close filter when clicked outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node) &&
        !(event.target as Element).closest(".filter-button")
      ) {
        setIsFilterOpen(false);
      }
    }
    if (isFilterOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isFilterOpen]);

  return (
    <div>
      <div className="container mx-auto mb-20">
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row gap-3 mt-8 mb-7">
              <div className="flex flex-col sm:flex-row flex-1 items-center border-0 sm:border sm:border-color rounded-[69px] min-h-[56px] pe-2 space-y-4 sm:space-y-0">
                <div className="flex flex-1 w-full flex-col sm:flex-row items-center px-0 sm:px-4 space-y-4 sm:space-y-0">
                  <div className="location w-full">
                    <input
                      className="w-full h-[56px] p-4 rounded-[9px] border border-color sm:border-0 focus:outline-0"
                      placeholder="Location"
                      type="text"
                    />
                  </div>
                  <span className="border-l-1 border-color h-[22px] hidden sm:inline-block"></span>
                  <div className="dates w-full">
                    <input
                      className="w-full h-[56px] p-4 rounded-[9px] border border-color sm:border-0 focus:outline-0"
                      placeholder="Select Date"
                      type="text"
                    />
                  </div>
                  <span className="border-l-1 border-color h-[22px] hidden sm:inline-block"></span>
                  <div className="person w-full">
                    <select className="w-full h-[56px] rounded-[9px] appearance-none p-4 border border-color sm:border-0 focus:outline-0">
                      <option>1 Adults</option>
                      <option>2 Adults</option>
                      <option>3 Adults</option>
                      <option>4 Adults</option>
                      <option>5 Adults</option>
                    </select>
                  </div>
                </div>
                <div className="w-full sm:w-auto">
                  <button className="flex justify-center items-center w-full h-[56px] gap-2 sm:gap-0 sm:w-[32px] sm:h-[32px] bg-[#073A56] rounded-full">
                    <i>
                      <Image
                        src="/search-icon.svg"
                        alt="Icon"
                        width={16}
                        height={16}
                      />
                    </i>
                    <span className="text-white text-base block sm:hidden">
                      Search
                    </span>
                  </button>
                </div>
              </div>
              <div>
                <button
                  className="filter-button flex w-full justify-center items-center px-7 py-4 gap-2 text-base text-[#073A56] h-[56px] rounded-[9px] border border-[#073A56] cursor-pointer transition-colors duration-300 hover:bg-gray-100"
                  onClick={() => setIsFilterOpen(true)}
                >
                  <i className="w-[15px] block">
                    <Image
                      src="/filter-icon.svg"
                      alt="Icon"
                      width={15}
                      height={14}
                    />
                  </i>{" "}
                  <span>Filter</span>
                </button>
              </div>
            </div>
            <section>
              <div className="relative">
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                  <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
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
                        className="w-full h-[220px]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="space-y-2">
                        <Link
                          href="/details"
                          className="text-base font-semibold block cursor-pointer hover:underline"
                        >
                          Seaside Serenity Villa
                        </Link>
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
                        <Link
                          className="flex gap-1.5 items-center"
                          href="/details"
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
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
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
                        className="w-full h-[220px]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="space-y-2">
                        <Link
                          href="/details"
                          className="text-base font-semibold block cursor-pointer hover:underline"
                        >
                          Seaside Serenity Villa
                        </Link>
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
                        <Link
                          className="flex gap-1.5 items-center"
                          href="/details"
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
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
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
                        className="w-full h-[220px]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="space-y-2">
                        <Link
                          href="/details"
                          className="text-base font-semibold block cursor-pointer hover:underline"
                        >
                          Seaside Serenity Villa
                        </Link>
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
                        <Link
                          className="flex gap-1.5 items-center"
                          href="/details"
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
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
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
                        className="w-full h-[220px]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="space-y-2">
                        <Link
                          href="/details"
                          className="text-base font-semibold block cursor-pointer hover:underline"
                        >
                          Seaside Serenity Villa
                        </Link>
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
                        <Link
                          className="flex gap-1.5 items-center"
                          href="/details"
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
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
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
                        className="w-full h-[220px]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="space-y-2">
                        <Link
                          href="/details"
                          className="text-base font-semibold block cursor-pointer hover:underline"
                        >
                          Seaside Serenity Villa
                        </Link>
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
                        <Link
                          className="flex gap-1.5 items-center"
                          href="/details"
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
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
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
                        className="w-full h-[220px]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="space-y-2">
                        <Link
                          href="/details"
                          className="text-base font-semibold block cursor-pointer hover:underline"
                        >
                          Seaside Serenity Villa
                        </Link>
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
                        <Link
                          className="flex gap-1.5 items-center"
                          href="/details"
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
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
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
                        className="w-full h-[220px]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="space-y-2">
                        <Link
                          href="/details"
                          className="text-base font-semibold block cursor-pointer hover:underline"
                        >
                          Seaside Serenity Villa
                        </Link>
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
                        <Link
                          className="flex gap-1.5 items-center"
                          href="/details"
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
                        </Link>
                      </div>
                    </div>
                  </div>
                  <div className="card rounded-[16px] border border-color transition-shadow hover:shadow-[0_12px_24px_0_#0000001F] overflow-hidden">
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
                        className="w-full h-[220px]"
                      />
                    </div>
                    <div className="p-4">
                      <div className="space-y-2">
                        <Link
                          href="/details"
                          className="text-base font-semibold block cursor-pointer hover:underline"
                        >
                          Seaside Serenity Villa
                        </Link>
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
                        <Link
                          className="flex gap-1.5 items-center"
                          href="/details"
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
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Slide-in filter window */}
            <div
              ref={filterRef}
              className={`fixed top-0 right-0 h-full w-full sm:w-[630px] bg-white shadow-lg z-50 transform transition-transform duration-300 ${
                isFilterOpen ? "translate-x-0" : "translate-x-full"
              }`}
            >
              <div className="p-6 flex justify-between items-center border-b border-color">
                <h4 className="text-[24px] font-semibold">Filter</h4>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  aria-label="Close filter panel"
                  className="flex justify-center items-center cursor-pointer w-[25px] h-[25px] bg-[#D60012] transition-colors duration-300 hover:bg-red-500 rounded-full"
                >
                  <Image
                    src="/cross-icon.svg"
                    alt="Icon"
                    width={10}
                    height={10}
                  />
                </button>
              </div>
              <div className="p-6">
                <FilterModal />
              </div>
            </div>
            {/* Optional overlay to darken background when filter is open */}
            {isFilterOpen && (
              <div className="fixed inset-0 bg-black opacity-30 z-40"></div>
            )}
          </div>
          <div className="flex-1 relative">
            <div className="sticky top-[110px] rounded-[32px] overflow-hidden mt-6 border-0 h-[78vh] z-0">
              <div className="absolute top-0 left-0 right-0 p-7 z-10">
                <div className="flex justify-between">
                  <a
                    className="w-[40px] h-[40px] bg-white flex justify-center items-center rounded-full shadow-[0px_4px_12px_0px_#0000001F]  hover:bg-gray-100 transition-colors duration-300 ease-in-out"
                    href="javascript://"
                  >
                    <Image
                      src="/cross-black-icon.svg"
                      alt="Icon"
                      width={13}
                      height={13}
                    />
                  </a>
                  <a
                    className="w-[40px] h-[40px] bg-white flex justify-center items-center rounded-full shadow-[0px_4px_12px_0px_#0000001F]  hover:bg-gray-100 transition-colors duration-300 ease-in-out"
                    href="javascript://"
                  >
                    <Image
                      src="/extend-black-icon.svg"
                      alt="Icon"
                      width={13}
                      height={13}
                    />
                  </a>
                </div>
              </div>
              <iframe
                className="border-0 w-full h-full"
                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d2965.0824050173574!2d-93.63905729999999!3d41.998507000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sWebFilings%2C+University+Boulevard%2C+Ames%2C+IA!5e0!3m2!1sen!2sus!4v1390839289319"
                width="100%"
                height="100%"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Listing;
