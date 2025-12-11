"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

const steps = [
  "get-started", // Step 1
  "property-type", // Step 2
  "places", // Step 3
  "rooms-and-guests", // Step 4
  "address", // Step 5
  "amenities", // Step 6
  "property-photos", // Step 7
  "create-title", // Step 8
  "pricing", // Step 9
  "few-questions", // Step 10
  "review", // Step 11
  "rules", // Step 12
  "review", // Step 13
  "publish", // Step 14 (if you have one)
];

export default function HostHeader({
  onSaveExit,
}: {
  onSaveExit?: () => void;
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

  const handleSaveExit = async () => {
    if (onSaveExit) await onSaveExit();
    router.push("/dashboard");
  };

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 left-0 right-0 bg-white z-50 border-b border-gray-200">
        <div className="container mx-auto">
          <div className="flex h-20 items-center justify-between">
            {/* Left */}
            <Link href="/help-center" className="text-gray-600 text-base">
              Help Center
            </Link>

            {/* Center Logo */}
            <Link
              href="/"
              aria-label="Home"
              className="inline-flex items-center"
            >
              <Image src="/logo.svg" alt="Logo" width={168} height={52} />
            </Link>

            {/* Right */}
            <button
              onClick={handleSaveExit}
              className="bg-[#0a2540] hover:bg-[#102c52] text-white px-6 py-2 rounded-md text-sm font-medium transition"
            >
              Save & Exit
            </button>
          </div>
        </div>
      </header>

      {/* Progress bar (below border) */}
      <div className="w-full h-[6px]">
        <div
          className="h-full bg-[#008a2e] rounded-r-full transition-all duration-500 ease-in-out"
          style={{ width: `${percent}%` }}
        ></div>
      </div>
    </>
  );
}
