"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import LoginSignupModal from "../modal/LoginSignup";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";
import { RootState } from "@/store/store";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  const accountBtnRef = useRef<HTMLButtonElement>(null);
  const accountDropdownRef = useRef<HTMLDivElement>(null);

  const dispatch = useDispatch();
  const router = useRouter();

  const toggleModal = () => setOpenModal((prev) => !prev);

  const token = useSelector((state: RootState) => state.auth.token);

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

  const handleLogout = () => {
    dispatch(logout());
    router.push("/");
    setAccountMenuOpen(false);
  };

  return (
    <header className="bg-primary sticky top-0 left-0 right-0 z-50 bg-white py-3 border-b-1 border-color-2">
      <div className="container mx-auto">
        <div className="flex h-16 items-center justify-between">
          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold">
            <Link className="light-text-color text-base" href="/shorts">
              Shorts
            </Link>
            <Link className="light-text-color text-base" href="/help-center">
              Help Center
            </Link>
            <Link className="light-text-color text-base" href="/about-us">
              About us
            </Link>
          </nav>

          {/* Logo */}
          <Link href="/" aria-label="Home" className="inline-flex items-center">
            <Image src="/logo.svg" alt="logo" width={168} height={52} />
          </Link>

          {/* Right actions (desktop) */}
          <div className="hidden lg:flex items-center gap-8  font-semibold">
            <Link
              className="light-text-color text-base flex gap-1.5 items-center"
              href="javascript://"
            >
              <i>
                <Image src="/mob.svg" alt="Profile" width={14} height={20} />
              </i>
              <span>Get the app</span>
            </Link>
            <Link
              className="light-text-color text-base"
              href="/become-a-host/home-host"
            >
              List Your property
            </Link>

            {/* Account dropdown */}
            <div className="relative">
              <button
                type="button"
                ref={accountBtnRef}
                className="light-text-color text-base flex items-center gap-2 cursor-pointer"
                onClick={() => setAccountMenuOpen((v) => !v)}
              >
                <Image
                  src="/profile-ph.svg"
                  alt="Profile"
                  width={21}
                  height={21}
                />
                <span>Account</span>
              </button>

              <div
                ref={accountDropdownRef}
                className={`account-dropdown w-[322px] absolute right-0 mt-2 rounded-[16px] shadow-[4px_0px_24px_0px_#0000001F] bg-white p-5 z-20 transition-all duration-300 origin-top
                  ${
                    accountMenuOpen
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
              >
                {token && (
                  <Link
                    href="javascript://"
                    className="block w-full pb-3 mb-3 text-base border-b-1 border-color"
                  >
                    My Account
                  </Link>
                )}

                {!token && (
                  <Link
                    href="javascript://"
                    className="block pb-3 mb-3 text-base border-b-1 border-color"
                    onClick={toggleModal}
                  >
                    Login/Sign Up
                  </Link>
                )}

                <Link href="javascript://" className="block py-2 text-base">
                  Inbox
                </Link>
                <Link href="/notification" className="block py-2 text-base">
                  Notification
                </Link>

                <Link
                  href="/dashboard/my-bookings"
                  className="block py-2 text-base"
                >
                  My Bookings
                </Link>
                <Link href="/saved" className="block py-2 text-base">
                  Saved
                </Link>
                {token && (
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left pt-3 mt-3 text-base border-t-1 border-color"
                  >
                    Logout
                  </button>
                )}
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
            <Link className="light-text-color text-base" href="/shorts">
              Shorts
            </Link>
            <Link className="light-text-color text-base" href="/help-center">
              Help Center
            </Link>
            <Link className="light-text-color text-base" href="/about-us">
              About us
            </Link>
            <Link
              className="light-text-color text-base"
              href="/become-a-host/get-started"
            >
              List Your property
            </Link>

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
                {token && (
                  <Link
                    href="javascript://"
                    className="block w-full pb-3 mb-3 text-base border-b-1 border-color"
                  >
                    My Account
                  </Link>
                )}
                {!token && (
                  <Link
                    href="javascript://"
                    className="block pb-3 mb-3 text-base border-b-1 border-color"
                    onClick={toggleModal}
                  >
                    Login/Sign Up
                  </Link>
                )}

                <Link href="javascript://" className="block py-2 text-base">
                  Inbox
                </Link>

                <Link href="/notification" className="block py-2 text-base">
                  Notification
                </Link>

                <Link
                  href="/dashboard/my-bookings"
                  className="block py-2 text-base"
                >
                  My Bookings
                </Link>
                <Link href="/saved" className="block py-2 text-base">
                  Saved
                </Link>
                {token && (
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left pt-3 mt-3 text-base border-t-1 border-color"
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
