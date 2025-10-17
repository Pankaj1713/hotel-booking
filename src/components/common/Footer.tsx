"use client";
import { useState } from "react";
import Image from "next/image";
const Footer = () => (
  <footer className="border-t-1 border-color-2">
    <div className="container mx-auto pt-20">
      <div className="flex flex-col xl:flex-row justify-between gap-20">
        <div className="flex flex-col sm:flex-row xl:flex-col gap-0 sm:gap-8 xl:gap-0">
          <a href="/" aria-label="Home" className="inline-flex items-center">
            <Image src="/logo.svg" alt="logo" width={168} height={52} />
          </a>
          <p className="max-w-[150px] mt-4 mb-4">
            More Comfortable. More Classy.
          </p>
          <div className="mt-4 flex gap-2">
            <div>
              <a href="javascript://">
                <Image src="/app-store.png" alt="Icon" width={168} height={56} />
              </a>
            </div>
            <div>
              <a href="javascript://">
                <Image src="/google-play.png" alt="Icon" width={189} height={56} />
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row justify-between gap-8 flex-1">
          <div>
            <div>
              <h5 className="text-lg font-semibold leading-[26px] mb-6">Property Type</h5>
            </div>
            <div className="space-y-4">
              <a className="text-sm font-light block" href="javascript://">Hotels</a>
              <a className="text-sm font-light block" href="javascript://">Apartments</a>
              <a className="text-sm font-light block" href="javascript://">Villas</a>
              <a className="text-sm font-light block" href="javascript://">Cabin</a>
              <a className="text-sm font-light block" href="javascript://">Glamping</a>
              <a className="text-sm font-light block" href="javascript://">Domes</a>
            </div>
          </div>
          <div>
            <div>
              <h5 className="text-lg font-semibold leading-[26px] mb-6">Company</h5>
            </div>
            <div className="space-y-4">
              <a className="text-sm font-light block" href="javascript://">About Us</a>
              <a className="text-sm font-light block" href="javascript://">Contact Us</a>
              <a className="text-sm font-light block" href="javascript://">Terms of Service</a>
              <a className="text-sm font-light block" href="javascript://">Privacy Policy</a>
            </div>
          </div>
          <div>
            <div>
              <h5 className="text-lg font-semibold leading-[26px] mb-6">Office Address</h5>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-light block max-w-[180px]">Main Road, Amioûn, Liban-Nord, Lebanon</p>
            </div>
          </div>
          <div>
            <div>
              <h5 className="text-lg font-semibold leading-[26px] mb-6">Let’s Chat</h5>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-light block">lebanonrentals123@gmail.com</p>
            </div>

            <div className="flex gap-1.5 mt-5">
              <a className="flex w-[40px] h-[40px] justify-center items-center rounded-full transition-colors duration-300 ease-in-out  hover:bg-gray-200" href="javascript://">
                <Image src="/instagram.svg" alt="Instagram" width={20} height={20} />
              </a>
              <a className="flex w-[40px] h-[40px] justify-center items-center rounded-full transition-colors duration-300 ease-in-out  hover:bg-gray-200" href="javascript://">
                <Image src="/facebook.svg" alt="facebook" width={12} height={23} />
              </a>
              <a className="flex w-[40px] h-[40px] justify-center items-center rounded-full transition-colors duration-300 ease-in-out  hover:bg-gray-200" href="javascript://">
                <Image src="/github.svg" alt="github" width={20} height={20} />
              </a>
              <a className="flex w-[40px] h-[40px] justify-center items-center rounded-full transition-colors duration-300 ease-in-out  hover:bg-gray-200" href="javascript://">
                <Image src="/telegram.svg" alt="telegram" width={19} height={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="py-6 border-t-1 border-color-2 mt-10">
        <p className="light-text-color text-base text-center">© 2025 Lebanon Rental. All rights reserved</p>
      </div>
    </div>
  </footer>
);
export default Footer;
