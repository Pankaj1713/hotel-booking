"use client";

// Strict type for our rules
export interface RulesState {
  isAllowPets: boolean;
  isSmoking: boolean;
  isInfant: boolean;
}

interface RulesPopupProps {
  rules: RulesState;
  onClose: () => void;
  // keyof ensures we only toggle valid keys
  onToggle: (key: keyof RulesState, value: boolean) => void;
  handleSaveRules: () => Promise<void>;
}

const RulesPopup = ({
  rules,
  onClose,
  onToggle,
  handleSaveRules,
}: RulesPopupProps) => {
  // Mapping API keys to display labels
  const options: { key: keyof RulesState; label: string }[] = [
    { key: "isSmoking", label: "Smoking" },
    { key: "isAllowPets", label: "Pets Allowed" },
    { key: "isInfant", label: "Infants Allowed" },
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white p-6 rounded-[20px] shadow-2xl w-full max-w-sm mx-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold">Additional Rules</h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="space-y-5">
          {options.map((option) => (
            <label
              key={option.key}
              className="flex items-center gap-3 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={rules[option.key]}
                onChange={(e) => onToggle(option.key, e.target.checked)}
                className="w-[18px] h-[18px] cursor-pointer"
                style={{ accentColor: "#073A56" }}
              />
              <span className="text-base text-[#1A1A1A]">{option.label}</span>
            </label>
          ))}
        </div>

        <button
          onClick={handleSaveRules}
          className="w-full mt-8 bg-[#073A56] text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
        >
          Done
        </button>
      </div>
    </div>
  );
};

export default RulesPopup;
