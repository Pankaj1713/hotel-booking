"use client";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);

  // Refs for dropdown and button
  const accountBtnRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!accountMenuOpen) return;

    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(target) &&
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
          <nav className="flex items-center order-2 lg:order-1">
            <a className="light-text-color text-base" href="javascript://">
              Help Center
            </a>
          </nav>
          {/* Logo */}
          <a
            href="/"
            aria-label="Home"
            className="inline-flex items-center lg:order-2"
          >
            <Image src="/logo.svg" alt="logo" width={168} height={52} />
          </a>
          {/* Right actions (desktop) */}
          <div className="hidden lg:flex items-center gap-8 lg:order-3">
            <a className="primary-btn" href="javascript://">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
