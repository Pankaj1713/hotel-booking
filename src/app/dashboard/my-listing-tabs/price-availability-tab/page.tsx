"use client";
import Image from "next/image";
const PriceAvailabliityTab = () => {
  return (
    <section className="space-y-6">
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Nightly Price</h6>
            </div>
            <div>
              <a
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href="javascript://"
              >
                Edit
              </a>
            </div>
          </div>
          <p className="light-text-color">$100 per night</p>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between">
            <div>
              <h6 className="font-semibold text-base">Calendar Availability</h6>
            </div>
            <div>
              <a
                className="font-semibold underline transition-colors duration-300 ease-in-out hover:no-underline"
                href="javascript://"
              >
                Open Calendar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PriceAvailabliityTab;
