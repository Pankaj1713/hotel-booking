"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import LoginSignupModal from "../modal/LoginSignup";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";
import { deleteCookie } from "cookies-next";

const Header = () => {
  const [open, setOpen] = useState(false); // Mobile Menu
  const [openModal, setOpenModal] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const accountBtnRef = useRef<HTMLButtonElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);

  const dispatch = useDispatch();
  const router = useRouter();
  const userData = useSelector((state: any) => state.auth);

  console.log({ userData });

  const toggleModal = () => setOpenModal((prev) => !prev);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        accountMenuOpen &&
        accountDropdownRef.current &&
        !accountDropdownRef.current.contains(target) &&
        !accountBtnRef.current?.contains(target)
      ) {
        setAccountMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [accountMenuOpen]);

  const handleLogout = () => {
    dispatch(logout());
    deleteCookie("userToken");
    router.push("/");
    setAccountMenuOpen(false);
  };

  return (
    <header className="bg-white sticky top-0 left-0 right-0 z-999 py-3 border-b border-color-2">
      <div className="container mx-auto px-4">
        <div className="relative flex h-16 items-center justify-between">
          {/* --- 1. LEFT SIDE: Desktop Navigation --- */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold">
            <Link
              className="light-text-color text-base hover:text-black transition-colors"
              href="/shorts"
            >
              Shorts
            </Link>
            <Link
              className="light-text-color text-base hover:text-black transition-colors"
              href="/help-center"
            >
              Help Center
            </Link>
            <Link
              className="light-text-color text-base hover:text-black transition-colors"
              href="/about-us"
            >
              About us
            </Link>
          </nav>

          {/* --- 2. CENTER: Logo (Centered on Mobile, Auto on Desktop) --- */}
          <Link
            href="/"
            aria-label="Home"
            className="flex items-center absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
          >
            <Image
              src="/logo.svg"
              alt="logo"
              width={160}
              height={48}
              priority
            />
          </Link>

          {/* --- 3. RIGHT SIDE: Actions & Hamburger --- */}
          <div className="flex items-center gap-4 lg:gap-8">
            {/* Desktop Only Actions */}
            <div className="hidden lg:flex items-center gap-8 font-semibold">
              <Link
                className="light-text-color text-base flex gap-1.5 items-center hover:text-black"
                href="/"
              >
                <Image src="/mob.svg" alt="App" width={14} height={20} />
                <span>Get the app</span>
              </Link>
              <Link
                className="light-text-color text-base hover:text-black"
                href="/become-a-host/home-host"
              >
                List Your property
              </Link>

              {/* Account Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  ref={accountBtnRef}
                  className="light-text-color text-base flex items-center gap-2 cursor-pointer outline-none"
                  onClick={() => setAccountMenuOpen((v) => !v)}
                >
                  <Image
                    src="/profile-ph.svg"
                    alt="Profile"
                    width={24}
                    height={24}
                  />
                  <span>Account</span>
                </button>

                <div
                  ref={accountDropdownRef}
                  className={`account-dropdown w-[280px] absolute right-0 mt-3 rounded-2xl shadow-xl bg-white p-4 z-20 transition-all duration-300 origin-top-right border border-gray-100
                    ${
                      accountMenuOpen
                        ? "opacity-100 scale-100"
                        : "opacity-0 scale-95 pointer-events-none"
                    }`}
                >
                  {userData?.token ? (
                    <Link
                      href="/profile"
                      className="block w-full pb-3 mb-2 text-base border-b border-gray-100 font-medium"
                    >
                      My Account
                    </Link>
                  ) : (
                    <button
                      onClick={toggleModal}
                      className="block w-full text-left pb-3 mb-2 text-base border-b border-gray-100 font-medium"
                    >
                      Login/Sign Up
                    </button>
                  )}

                  {userData?.user?.isHost && (
                    <Link
                      href="/dashboard"
                      className="block py-2 text-base font-medium transition-transform"
                    >
                      Dashboard
                    </Link>
                  )}

                  <Link
                    href="/inbox"
                    className="block py-2 text-base font-medium transition-transform"
                  >
                    Inbox
                  </Link>
                  <Link
                    href="/notification"
                    className="block py-2 text-base font-medium transition-transform"
                  >
                    Notification
                  </Link>
                  <Link
                    href="/dashboard/my-bookings"
                    className="block py-2 text-base font-medium transition-transform"
                  >
                    My Bookings
                  </Link>
                  {userData?.token && (
                    <Link
                      href="/saved"
                      className="block py-2 text-base font-medium transition-transform"
                    >
                      Saved
                    </Link>
                  )}

                  {userData?.token && (
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left pt-3 mt-2 text-sm border-t border-gray-100 text-red-500 font-medium"
                    >
                      Logout
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* --- MOBILE HAMBURGER (Pushed to the right via flex) --- */}
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-gray-50 text-dark transition-colors hover:bg-gray-100"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* --- MOBILE OVERLAY PANEL --- */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out fixed left-0 right-0 top-[88px] bg-white shadow-2xl z-40 px-6 border-t border-gray-100 ${
            open
              ? "max-h-screen opacity-100 py-6"
              : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <nav className="flex flex-col gap-4 font-medium">
            <Link onClick={() => setOpen(false)} href="/shorts">
              Shorts
            </Link>
            <Link onClick={() => setOpen(false)} href="/help-center">
              Help Center
            </Link>
            <Link onClick={() => setOpen(false)} href="/about-us">
              About us
            </Link>
            <Link
              onClick={() => setOpen(false)}
              href="/become-a-host/get-started"
              className="text-primary-blue font-bold"
            >
              List Your property
            </Link>

            <div className="h-px bg-gray-100 my-2" />

            <div className="flex flex-col">
              <button
                className="flex items-center justify-between w-full py-2"
                onClick={() => setAccountMenuOpen(!accountMenuOpen)}
              >
                <span className="font-bold">Account Settings</span>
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
                className={`flex flex-col gap-3 pl-2 transition-all duration-300 ${
                  accountMenuOpen ? "max-h-80 mt-3" : "max-h-0 overflow-hidden"
                }`}
              >
                {userData?.token ? (
                  <Link href="/profile" className="py-1">
                    My Account
                  </Link>
                ) : (
                  <button onClick={toggleModal} className="text-left py-1">
                    Login/Sign Up
                  </button>
                )}
                <Link href="/notification" className="py-1">
                  Notifications
                </Link>
                <Link href="/dashboard/my-bookings" className="py-1">
                  My Bookings
                </Link>
                {userData?.token && (
                  <button
                    onClick={handleLogout}
                    className="text-left text-red-500 font-bold py-2 border-t border-gray-100 mt-2"
                  >
                    Logout
                  </button>
                )}
              </div>
            </div>
          </nav>
        </div>
      </div>

      <LoginSignupModal open={openModal} onClose={toggleModal} />
    </header>
  );
};

export default Header;
