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
  type, // 1. Add 'type' to your props
}: {
  onSaveExit?: () => void;
  type?: string; // 2. Define the type here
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

  // 3. Determine if progress bar should be hidden
  const isLandingPage = type === "landing-page";

  const handlePrimaryAction = async () => {
    if (isLandingPage) {
      router.push("/become-a-host/get-started");
      return;
    }

    // normal save & exit flow
    if (onSaveExit) await onSaveExit();
    router.push("/dashboard");
  };

  return (
    <>
      <header className="sticky top-0 left-0 right-0 bg-white z-50 border-b border-gray-200">
        <div className="container mx-auto">
          <div className="flex h-20 items-center justify-between">
            <Link href="/help-center" className="text-gray-600 text-base">
              Help Center
            </Link>

            <Link
              href="/"
              aria-label="Home"
              className="inline-flex items-center"
            >
              <Image src="/logo.svg" alt="Logo" width={168} height={52} />
            </Link>

            <button
              onClick={handlePrimaryAction}
              className="bg-[#0a2540] hover:bg-[#102c52] text-white px-6 py-2 rounded-md text-sm font-medium transition"
            >
              {isLandingPage ? "Get Started" : "Save & Exit"}
            </button>
          </div>
        </div>
      </header>

      {/* 4. Conditionally render the progress bar */}
      {!isLandingPage && (
        <div className="w-full h-[6px]">
          <div
            className="h-full bg-[#008a2e] rounded-r-full transition-all duration-500 ease-in-out"
            style={{ width: `${percent}%` }}
          ></div>
        </div>
      )}
    </>
  );
}
