"use client";
import Image from "next/image";
import Link from "next/link";
const PriceAvailabliityTab = ({ id, price }: { id: string; price: any }) => {
  return (
    <section className="space-y-6">
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Nightly Price</h6>
            </div>
            <div>
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/become-a-host/pricing?id=${id}`}
              >
                Edit
              </Link>
            </div>
          </div>
          <p className="light-text-color">${price || "N/A"}</p>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between">
            <div>
              <h6 className="font-semibold text-base">Calendar Availability</h6>
            </div>
            <div>
              {/* <a
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href="javascript://"
              >
                Open Calendar
              </a> */}
              <Link
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href={`/dashboard/availability?id=${id}`}
              >
                Edit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceAvailabliityTab;
