"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

const DashboardHeader = () => {
  const [open, setOpen] = useState(false); // mobile panel
  const [menuOpen, setMenuOpen] = useState(false); // desktop/mobile Menu dropdown
  const [accountMenuOpen, setAccountMenuOpen] = useState(false); // desktop/mobile Account dropdown

  // Desktop refs
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuDropdownRef = useRef<HTMLDivElement>(null);

  const accountBtnRef = useRef<HTMLButtonElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);

  // Close desktop dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (
        menuOpen &&
        menuDropdownRef.current &&
        !menuDropdownRef.current.contains(target) &&
        menuBtnRef.current &&
        !menuBtnRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }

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
  }, [menuOpen, accountMenuOpen]);

  return (
    <header className="bg-primary sticky top-0 left-0 right-0 z-50 bg-white py-3 border-b-1 border-color-2">
      <div className="container mx-auto">
        <div className="flex h-16 items-center justify-between">
          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link className="light-text-color text-base" href="/host/dashboard">
              Dashboard
            </Link>
            <Link className="light-text-color text-base" href="javascript://">
              Inbox
            </Link>
            <Link className="light-text-color text-base" href="javascript://">
              Calendar
            </Link>

            {/* Desktop Menu dropdown */}
            <div className="relative">
              <button
                type="button"
                ref={menuBtnRef}
                className="light-text-color text-base flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  setMenuOpen((v) => !v);
                  setAccountMenuOpen(false);
                }}
              >
                <span>Menu</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                ref={menuDropdownRef}
                className={`absolute right-0 mt-2 w-[322px] rounded-[16px] shadow-[4px_0px_24px_0px_#0000001F] bg-white p-5 z-20
                  transition-all duration-300 origin-top
                  ${
                    menuOpen
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
              >
                <Link href="/my-account" className="block pb-3 text-base">
                  My Account
                </Link>
                <Link
                  href="/notification"
                  className="block pb-3 mb-2 text-base border-b-1 border-color"
                >
                  Notification
                </Link>
                <Link href="j/help-center" className="block py-3 text-base">
                  Help Center
                </Link>
                <Link href="javascript://" className="block py-3 text-base">
                  Contact Us
                </Link>
                <Link
                  href="javascript://"
                  className="block pt-3 mt-3 text-base border-t-1 border-color"
                >
                  Logout
                </Link>
              </div>
            </div>
          </nav>

          {/* Logo */}
          <Link href="/" aria-label="Home" className="inline-flex items-center">
            <Image src="/logo.svg" alt="logo" width={168} height={52} />
          </Link>

          {/* Right actions (desktop) */}
          <div className="hidden lg:flex items-center gap-8">
            <Link className="light-text-color text-base" href="javascript://">
              Switch to Traveller
            </Link>

            {/* Desktop Account dropdown */}
            <div className="relative">
              <button
                type="button"
                ref={accountBtnRef}
                className="light-text-color text-base flex items-center gap-2 cursor-pointer"
                onClick={() => {
                  setAccountMenuOpen((v) => !v);
                  setMenuOpen(false);
                }}
              >
                <Image
                  src="/profile-ph.svg"
                  alt="Profile"
                  width={21}
                  height={21}
                />
                <span>John Doe</span>
              </button>

              <div
                ref={accountDropdownRef}
                className={`absolute right-0 mt-2 w-[322px] rounded-[16px] shadow-[4px_0px_24px_0px_#0000001F] bg-white p-5 z-20
                  transition-all duration-300 origin-top
                  ${
                    accountMenuOpen
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
              >
                <Link href="/my-account" className="block pb-3 text-base">
                  My Account
                </Link>
                <Link
                  href="/notification"
                  className="block pb-3 mb-2 text-base border-b-1 border-color"
                >
                  Notification
                </Link>
                <Link href="/help-center" className="block py-3 text-base">
                  Help Center
                </Link>
                <Link href="javascript://" className="block py-3 text-base">
                  Contact Us
                </Link>
                <Link
                  href="javascript://"
                  className="block pt-3 mt-3 text-base border-t-1 border-color"
                >
                  Logout
                </Link>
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
              className={`h-7 w-7 transition-transform ${
                open ? "border-2 primary-border-color" : ""
              }`}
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
            {/* Mobile Menu */}
            <div className="flex flex-col">
              <button
                type="button"
                className="light-text-color text-base py-2 flex items-center justify-between w-full"
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span>Menu</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen((v) => !v);
                  }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 origin-top ${
                  menuOpen
                    ? "max-h-40 opacity-100 scale-100"
                    : "max-h-0 opacity-0 scale-95"
                }`}
              >
                <Link
                  className="block light-text-color text-base py-2"
                  href="javascript://"
                >
                  Dashboard
                </Link>
                <Link
                  className="block light-text-color text-base py-2"
                  href="javascript://"
                >
                  Inbox
                </Link>
                <Link
                  className="block light-text-color text-base py-2"
                  href="javascript://"
                >
                  Calendar
                </Link>
              </div>
            </div>

            {/* Switch to Traveller */}
            <Link
              className="light-text-color text-base py-2"
              href="javascript://"
            >
              Switch to Traveller
            </Link>

            <div className="h-px bg-white/10 my-2 border-t border-t-[#D9D7D7]" />

            {/* Mobile Account */}
            <div className="flex flex-col">
              <button
                type="button"
                className="light-text-color text-base py-2 flex items-center justify-between w-full"
                onClick={() => setAccountMenuOpen((v) => !v)}
              >
                <span>John Doe</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    accountMenuOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAccountMenuOpen((v) => !v);
                  }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 origin-top ${
                  accountMenuOpen
                    ? "max-h-52 opacity-100 scale-100"
                    : "max-h-0 opacity-0 scale-95"
                }`}
              >
                <Link
                  className="block light-text-color text-base py-2"
                  href="javascript://"
                >
                  My Account
                </Link>
                <Link
                  className="block light-text-color text-base py-2"
                  href="javascript://"
                >
                  Notification
                </Link>
                <Link
                  className="block light-text-color text-base py-2"
                  href="/help-center"
                >
                  Help Center
                </Link>
                <Link
                  className="block light-text-color text-base py-2"
                  href="javascript://"
                >
                  Contact Us
                </Link>
                <Link
                  className="block light-text-color text-base py-2"
                  href="javascript://"
                >
                  Logout
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
