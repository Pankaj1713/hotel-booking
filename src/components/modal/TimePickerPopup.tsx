"use client";

interface TimePickerPopupProps {
  times: {
    checkInFrom: string;
    checkInTo: string;
    checkOutFrom: string;
    checkOutTo: string;
  };
  onClose: () => void;
  onTimeUpdate: (key: any, value: string) => void;
  onFinalSelection: (value: string) => void;
}

const TimePickerPopup = ({
  times,
  onClose,
  onTimeUpdate,
  onFinalSelection,
}: TimePickerPopupProps) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-[20px] shadow-2xl w-full max-w-md mx-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold">Edit Hours</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-black">
            ✕
          </button>
        </div>

        <div className="space-y-6">
          {/* Check In */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              Check In Window
            </label>
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={times.checkInFrom}
                onChange={(e) => onTimeUpdate("checkInFrom", e.target.value)}
                className="border rounded-lg p-2 w-full outline-none focus:border-black"
              />
              <span className="text-gray-400">to</span>
              <input
                type="time"
                value={times.checkInTo}
                onChange={(e) => onTimeUpdate("checkInTo", e.target.value)}
                className="border rounded-lg p-2 w-full outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Check Out */}
          <div>
            <label className="block text-sm font-semibold mb-2 text-primary font-bold">
              Check Out Window
            </label>
            <div className="flex items-center gap-2">
              <input
                type="time"
                value={times.checkOutFrom}
                onChange={(e) => onTimeUpdate("checkOutFrom", e.target.value)}
                className="border rounded-lg p-2 w-full outline-none focus:border-black"
              />
              <span className="text-gray-400">to</span>
              <input
                type="time"
                value={times.checkOutTo}
                onChange={(e) => onFinalSelection(e.target.value)}
                className="border-2 border-black rounded-lg p-2 w-full bg-blue-50 outline-none"
              />
            </div>
          </div>
        </div>

        <p className="mt-6 text-[10px] text-gray-400 text-center italic">
          Selecting the final "Check Out To" time will save your changes.
        </p>
      </div>
    </div>
  );
};

export default TimePickerPopup;
