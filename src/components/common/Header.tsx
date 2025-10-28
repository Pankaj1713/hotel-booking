"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const Header = () => {
  const [open, setOpen] = useState(false); // mobile panel
  const [accountMenuOpen, setAccountMenuOpen] = useState(false); // desktop & mobile account dropdown

  // Refs for dropdown and button
  const accountBtnRef = useRef<HTMLButtonElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (
        accountMenuOpen &&
        accountDropdownRef.current &&
        !accountDropdownRef.current.contains(target) &&
        accountBtnRef.current &&
        !accountBtnRef.current.contains(target)
      ) {
        setAccountMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [accountMenuOpen]);

  return (
    <header className="bg-primary sticky top-0 left-0 right-0 z-50 bg-white py-3 border-b-1 border-color-2">
      <div className="container mx-auto">
        <div className="flex h-16 items-center justify-between">
          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <a className="light-text-color text-base" href="javascript://">Shorts</a>
            <a className="light-text-color text-base" href="javascript://">Help Center</a>
            <a className="light-text-color text-base" href="javascript://">About us</a>
          </nav>

          {/* Logo */}
          <a href="/" aria-label="Home" className="inline-flex items-center">
            <Image src="/logo.svg" alt="logo" width={168} height={52} />
          </a>

          {/* Right actions (desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            <a className="light-text-color text-base flex gap-1.5 items-center" href="javascript://">
              <i><Image src="/mob.svg" alt="Profile" width={14} height={20} /></i>
              <span>Get the app</span>
            </a>
            <a className="light-text-color text-base" href="javascript://">List Your property</a>

            {/* Account dropdown */}
            <div className="relative">
              <button
                type="button"
                ref={accountBtnRef}
                className="light-text-color text-base flex items-center gap-2 cursor-pointer"
                onClick={() => setAccountMenuOpen((v) => !v)}
              >
                <Image src="/profile-ph.svg" alt="Profile" width={21} height={21} />
                <span>Account</span>
                {/* <svg
                  className={`w-4 h-4 transition-transform ${accountMenuOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg> */}
              </button>

              <div
                ref={accountDropdownRef}
                className={`account-dropdown w-[322px] absolute right-0 mt-2 rounded-[16px] shadow-[4px_0px_24px_0px_#0000001F] bg-white p-5 z-20
                  transition-all duration-300 origin-top
                  ${accountMenuOpen ? "opacity-100 scale-100" : "opacity-0 scale-95 pointer-events-none"}`}
              >
                <a href="javascript://" className="block pb-3 mb-3 text-base border-b-1 border-color">My Account</a>
                <a href="javascript://" className="block py-2 text-base">Inbox</a>
                <a href="javascript://" className="block py-2 text-base">My Bookings</a>
                <a href="javascript://" className="block py-2 text-base">Saved</a>
                <a href="javascript://" className="block pt-3 mt-3 text-base border-t-1 border-color">Logout</a>
              </div>
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded border border-white/20 text-dark"
          >
            <span className="sr-only">Open menu</span>
            <svg
              className={`h-7 w-7 transition-transform ${open ? "border-2 primary-border-color" : ""}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>

        {/* Mobile panel */}
        <div
          className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 fixed left-0 right-0 top-22 py-4 px-6 bg-[#F1F1F1] ${
            open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-3 py-3 border-t border-white/10">
            <a className="light-text-color text-base" href="javascript://">Shorts</a>
            <a className="light-text-color text-base" href="javascript://">Help Center</a>
            <a className="light-text-color text-base" href="javascript://">About us</a>
            <a className="light-text-color text-base" href="javascript://">List Your property</a>

            <div className="h-px bg-white/10 my-2 border-t border-t-[#D9D7D7]" />

            {/* Mobile Account */}
            <div className="flex flex-col">
              <button
                type="button"
                className="light-text-color text-base py-2 flex items-center justify-between w-full"
                onClick={() => setAccountMenuOpen((v) => !v)}
              >
                <span>Account</span>
                <svg
                  className={`w-4 h-4 transition-transform ${accountMenuOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  onClick={(e) => { e.stopPropagation(); setAccountMenuOpen((v) => !v); }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 origin-top ${
                  accountMenuOpen ? "max-h-52 opacity-100 scale-100" : "max-h-0 opacity-0 scale-95"
                }`}
              >
                <a href="javascript://" className="block py-2 text-base">My Account</a>
                <a href="javascript://" className="block py-2 text-base">Inbox</a>
                <a href="javascript://" className="block py-2 text-base">My Bookings</a>
                <a href="javascript://" className="block py-2 text-base">Saved</a>
                <a href="javascript://" className="block py-2 text-base">Logout</a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
