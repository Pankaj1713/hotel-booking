"use client";

import { useState } from "react";
import { putAPI } from "@/api/services";
import { APIS } from "@/api/endPoints";
import TimePickerPopup from "@/components/modal/TimePickerPopup";
import RulesPopup, { RulesState } from "@/components/modal/RulesPopup";

const PoliciesRules = ({
  id,
  detailsData,
}: {
  id: string;
  detailsData: any;
}) => {
  const [activePopup, setActivePopup] = useState<"time" | "rules" | null>(null);

  const [times, setTimes] = useState({
    checkInFrom: detailsData?.checkInTime?.fromTime || "12:00",
    checkInTo: detailsData?.checkInTime?.toTime || "23:00",
    checkOutFrom: detailsData?.checkOutTime?.fromTime || "06:00",
    checkOutTo: detailsData?.checkOutTime?.toTime || "11:00",
  });

  const [rules, setRules] = useState<RulesState>({
    isAllowPets: detailsData?.isAllowPets ?? false,
    isSmoking: detailsData?.isSmoking ?? false,
    isInfant: detailsData?.isInfant ?? false,
  });

  const handleTimeUpdate = (key: string, value: string) => {
    setTimes((prev) => ({ ...prev, [key]: value }));
  };

  const handleFinalTimeSelection = async (value: string) => {
    const finalTimes = { ...times, checkOutTo: value };
    setTimes(finalTimes);

    const payload = {
      checkInTime: {
        fromTime: finalTimes.checkInFrom,
        toTime: finalTimes.checkInTo,
      },
      checkOutTime: {
        fromTime: finalTimes.checkOutFrom,
        toTime: finalTimes.checkOutTo,
      },
      propertyId: id,
    };

    try {
      await putAPI(APIS.UPDATE_PROPERTY, payload);
      setActivePopup(null);
    } catch (error) {
      console.error("Failed to update check-out toTime", error);
    }
  };

  const handleRuleToggle = (key: keyof RulesState, value: boolean) => {
    setRules((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveRules = async () => {
    const payload = {
      isAllowPets: rules.isAllowPets,
      isSmoking: rules.isSmoking,
      isInfant: rules.isInfant,
      propertyId: id,
    };

    try {
      await putAPI(APIS.UPDATE_PROPERTY, payload);
      setActivePopup(null);
    } catch (error) {
      console.error("Failed to update additional rules", error);
    }
  };

  return (
    <section className="space-y-6">
      {/* Cancellation Policy */}
      <div className="border-color-2 border p-[18px] rounded-[9px]">
        <div className="flex justify-between mb-5">
          <h6 className="font-semibold text-base">Cancellation Policy</h6>
          <button className="font-semibold underline hover:no-underline">
            Edit
          </button>
        </div>
        <p className="light-text-color text-sm">
          Flexible: Full refund 1 day prior to arrival
        </p>
      </div>

      {/* Instant Booking */}
      <div className="border-color-2 border p-[18px] rounded-[9px]">
        <div className="flex justify-between mb-5">
          <h6 className="font-semibold text-base">Instant Booking</h6>
          <button className="font-semibold underline hover:no-underline">
            Edit
          </button>
        </div>
        <p className="light-text-color text-sm">
          Instant Book off – guests must send a reservation request
        </p>
      </div>

      {/* Check In / Check Out Card */}
      <div className="border-color-2 border p-[18px] rounded-[9px]">
        <div className="flex justify-between mb-5">
          <h6 className="font-semibold text-base">Check In / Check Out</h6>
          <button
            onClick={() => setActivePopup("time")}
            className="font-semibold underline hover:no-underline"
          >
            Edit
          </button>
        </div>
        <div className="space-y-2">
          <p className="light-text-color">
            Check In:-{" "}
            <span className="font-medium">
              {times.checkInFrom} - {times.checkInTo}
            </span>
          </p>
          <p className="light-text-color">
            Check Out:-{" "}
            <span className="font-medium">
              {times.checkOutFrom} - {times.checkOutTo}
            </span>
          </p>
        </div>
      </div>

      {/* Additional Rules Card */}
      <div className="border-color-2 border p-[18px] rounded-[9px]">
        <div className="flex justify-between mb-5">
          <h6 className="font-semibold text-base">Additional Rules</h6>
          <button
            onClick={() => setActivePopup("rules")}
            className="font-semibold underline hover:no-underline"
          >
            Edit
          </button>
        </div>
        <div className="space-y-1">
          <p className="light-text-color text-sm">
            Smoking:{" "}
            <span className="text-black font-medium">
              {rules.isSmoking ? "Allowed" : "Not allowed"}
            </span>
          </p>
          <p className="light-text-color text-sm">
            Pets:{" "}
            <span className="text-black font-medium">
              {rules.isAllowPets ? "Allowed" : "Not allowed"}
            </span>
          </p>
          <p className="light-text-color text-sm">
            Infants:{" "}
            <span className="text-black font-medium">
              {rules.isInfant ? "Allowed" : "Not allowed"}
            </span>
          </p>
        </div>
      </div>

      {activePopup === "time" && (
        <TimePickerPopup
          times={times}
          onClose={() => setActivePopup(null)}
          onTimeUpdate={handleTimeUpdate}
          onFinalSelection={handleFinalTimeSelection}
        />
      )}

      {activePopup === "rules" && (
        <RulesPopup
          rules={rules}
          onClose={() => setActivePopup(null)}
          onToggle={handleRuleToggle}
          handleSaveRules={handleSaveRules}
        />
      )}
    </section>
  );
};

export default PoliciesRules;
