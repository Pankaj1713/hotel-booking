"use client";
import Image from "next/image";
const PoliciesRules = () => {
  return (
    <section className="space-y-6">
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Cancellation Policy</h6>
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
          <p className="light-text-color">
            Flexible: Full refund in 1 day prior to arriaval
          </p>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Instant Booking</h6>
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
          <p className="light-text-color">
            Instant Book off - All guests must send a reservation request
          </p>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Check In / Check Out</h6>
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
          <div className="flex gap-10">
            <div className="space-y-4 flex-1">
              <p className="light-text-color">Check In:- 11:00AM</p>
              <p className="light-text-color">Check Out:- 10:00AM</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-color-2 border p-[18px] rounded-[9px] gap-6">
        <div>
          <div className="flex justify-between mb-5">
            <div>
              <h6 className="font-semibold text-base">Additional Rules</h6>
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
          <div className="flex gap-10">
            <div className="space-y-4 flex-1">
              <p className="light-text-color">Additional Rules</p>
              <p className="light-text-color">Smoking:- Not Allowed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PoliciesRules;
