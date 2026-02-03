"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

const steps = [
  "get-started",
  "property-type",
  "places",
  "rooms-and-guests",
  "address",
  "amenities",
  "property-photos",
  "create-title",
  "pricing",
  "few-questions",
  "review",
  "rules",
  "review",
  "publish",
];

export default function HostHeader({
  onSaveExit,
  type,
}: {
  onSaveExit?: () => void;
  type?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [currentStep, setCurrentStep] = useState(1);

  useEffect(() => {
    const current = pathname?.split("/").pop();
    const index = steps.findIndex((step) => step === current);
    setCurrentStep(index !== -1 ? index + 1 : 1);
  }, [pathname]);

  const totalSteps = steps.length;
  const percent = Math.min((currentStep / totalSteps) * 100, 100);

  const isLandingPage = type === "landing-page";

  const handlePrimaryAction = async () => {
    if (isLandingPage) {
      router.push("/become-a-host/get-started");
      return;
    }

    if (onSaveExit) await onSaveExit();
    router.push("/dashboard");
  };

  return (
    <>
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-16 sm:h-20 items-center justify-between">
            {/* Left */}
            <Link
              href="/help-center"
              className="text-sm sm:text-base text-gray-600 hidden sm:block"
            >
              Help Center
            </Link>

            {/* Center Logo */}
            <Link
              href="/"
              aria-label="Home"
              className="flex items-center justify-center"
            >
              <Image
                src="/logo.svg"
                alt="Logo"
                width={140}
                height={44}
                className="w-[120px] sm:w-[168px] h-auto"
              />
            </Link>

            {/* Right Button */}
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="bg-[#0a2540] hover:bg-[#102c52] text-white px-4 sm:px-6 py-2 rounded-md text-xs sm:text-sm font-medium transition"
            >
              {isLandingPage ? "Get Started" : "Save & Exit"}
            </button>
          </div>
        </div>
      </header>

      {/* PROGRESS BAR */}
      {!isLandingPage && (
        <div className="w-full h-[4px] sm:h-[6px] bg-gray-100">
          <div
            className="h-full bg-[#008a2e] rounded-r-full transition-all duration-500 ease-in-out"
            style={{ width: `${percent}%` }}
          />
        </div>
      )}
    </>
  );
}
