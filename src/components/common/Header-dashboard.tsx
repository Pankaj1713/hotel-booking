"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { deleteCookie } from "cookies-next";

const DashboardHeader = () => {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuDropdownRef = useRef<HTMLDivElement>(null);

  const accountBtnRef = useRef<HTMLButtonElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);

  const mobilePanelRef = useRef<HTMLDivElement>(null);

  const pathname = usePathname();

  const userName = useSelector((state: any) => state?.auth?.user?.name);

  const dispatch = useDispatch();

  const router = useRouter();

  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
    setAccountMenuOpen(false);
  }, [pathname]);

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

      if (
        mobilePanelRef.current &&
        !mobilePanelRef.current.contains(target) &&
        open
      ) {
        setMenuOpen(false);
        setAccountMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen, accountMenuOpen, open]);

  const closeAllMenus = () => {
    setOpen(false);
    setMenuOpen(false);
    setAccountMenuOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    deleteCookie("userToken");
    router.push("/");
    setAccountMenuOpen(false);
  };

  return (
    <header className="bg-primary sticky top-0 left-0 right-0 z-50 bg-white py-3 border-b-1 border-color-2">
      <div className="container mx-auto">
        <div className="flex h-16 items-center justify-between">
          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              className="light-text-color text-base"
              href="/dashboard"
              onClick={closeAllMenus}
            >
              Dashboard
            </Link>
            <Link
              href="/dashboard//chat"
              className="light-text-color text-base"
            >
              Inbox
            </Link>
            <Link
              className="light-text-color text-base"
              href="/dashboard/availability"
            >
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
                <Link
                  href="/dashboard/my-listing"
                  className="block pb-3 text-base"
                  onClick={closeAllMenus}
                >
                  My Listings
                </Link>
                <Link
                  href="/dashboard/my-bookings"
                  className="block pb-3 mb-2 text-base border-b-1 border-color"
                  onClick={closeAllMenus}
                >
                  My Bookings
                </Link>
                <Link
                  href="/become-a-host/get-started"
                  className="block py-3 text-base"
                  onClick={closeAllMenus}
                >
                  Create a new Listing
                </Link>
                <Link href="javascript://" className="block py-3 text-base">
                  Earnings
                </Link>
              </div>
            </div>
          </nav>

          {/* Logo */}
          <Link
            href="/"
            aria-label="Home"
            onClick={closeAllMenus}
            className="inline-flex items-center"
          >
            <Image src="/logo.svg" alt="logo" width={168} height={52} />
          </Link>

          {/* Right actions (desktop) */}
          <div className="hidden lg:flex items-center gap-8 font-semibold">
            <Link
              className="light-text-color text-base font-semibold"
              href="/"
              onClick={closeAllMenus}
            >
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
                }}
              >
                <Image
                  src="/profile-ph.svg"
                  alt="Profile"
                  width={21}
                  height={21}
                />
                <span className="capitalize">{userName}</span>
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
                <Link
                  href="/dashboard/host-my-account"
                  className="block pb-3 text-base"
                  onClick={closeAllMenus}
                >
                  My Account
                </Link>
                <Link
                  href="/notification"
                  className="block pb-3 mb-2 text-base border-b-1 border-color"
                  onClick={closeAllMenus}
                >
                  Notification
                </Link>
                <Link
                  href="/help-center"
                  className="block py-3 text-base"
                  onClick={closeAllMenus}
                >
                  Help Center
                </Link>
                <Link href="javascript://" className="block py-3 text-base">
                  Contact Us
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left pt-3 mt-2 text-sm border-t border-gray-100 text-red-500 font-medium"
                >
                  Logout
                </button>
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
            <svg
              className={`h-7 w-7 transition-transform`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>

        {/* MOBILE PANEL */}
        <div
          ref={mobilePanelRef}
          className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 fixed left-0 right-0 top-22 py-4 px-6 bg-[#F1F1F1] 
        ${open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
        >
          <nav className="flex flex-col gap-3 py-3 border-t border-white/10">
            {/* Mobile Menu */}
            <div className="flex flex-col">
              <button
                type="button"
                ref={menuBtnRef}
                className="light-text-color text-base py-2 flex items-center justify-between w-full"
                // className="light-text-color text-base flex items-center gap-2 cursor-pointer"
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
                className={`overflow-hidden transition-all duration-300 origin-top ${
                  menuOpen
                    ? "max-h-40 opacity-100 scale-100"
                    : "max-h-0 opacity-0 scale-95"
                }`}
              >
                <Link
                  href="/dashboard"
                  className="block py-2"
                  onClick={closeAllMenus}
                >
                  Dashboard
                </Link>
                <Link href="/dashboard//chat" className="block py-2">
                  Inbox
                </Link>
                <Link href="/dashboard/availability" className="block py-2">
                  Calendar
                </Link>
              </div>
            </div>

            {/* Switch to traveller */}
            <Link href="/" className="py-2" onClick={closeAllMenus}>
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
                <span className="capitalize">{userName}</span>
                <svg
                  className={`w-4 h-4 transition-transform ${
                    accountMenuOpen ? "rotate-180" : ""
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
                className={`overflow-hidden transition-all duration-300 origin-top ${
                  accountMenuOpen
                    ? "max-h-52 opacity-100 scale-100"
                    : "max-h-0 opacity-0 scale-95"
                }`}
              >
                <Link
                  href="/dashboard/my-listing"
                  className="block pb-3"
                  onClick={closeAllMenus}
                >
                  My Listings
                </Link>
                <Link
                  href="/dashboard/my-bookings"
                  className="block pb-3 border-b"
                  onClick={closeAllMenus}
                >
                  My Bookings
                </Link>
                <Link
                  href="/become-a-host/get-started"
                  className="block py-3"
                  onClick={closeAllMenus}
                >
                  Create a new Listing
                </Link>
                <Link href="javascript://" className="block py-3">
                  Earnings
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
