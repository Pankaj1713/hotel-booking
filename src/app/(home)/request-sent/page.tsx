"use client";
import Image from "next/image";
import Link from "next/link";

const RequestSend = () => {
  return (
    <div>
      <div className="container mx-auto my-30 text-center">
        <div>
          <div className="flex justify-center">
            <Image
              src="/circle-filled-blue-check-icon.svg"
              alt="Icon"
              width={120}
              height={120}
            />
          </div>

          <div className="mt-10">
            <h5 className="text-[24px] font-semibold mb-5">
              Request sent to Host
            </h5>
            <p className="light-text-color max-w-[540px] mx-auto leading-6">
              The host has 24 hours to accept your request. You’ll pay now, but
              get a full refund if the booking isn’t confirmed.
            </p>
          </div>
          <div className="mt-7">
            <Link href="/" className="primary-btn min-w-[273px]">
              Explore Lebnon Rental
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequestSend;
