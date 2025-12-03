"use client";

interface CounterRowProps {
  label: string;
  value: number;
  min: number;
  subLabel?: string;
  onChange: (value: number) => void;
}

const CounterRow = ({
  label,
  value,
  min,
  subLabel,
  onChange,
}: CounterRowProps) => {
  return (
    <div className="flex justify-between items-center py-3">
      <div className="flex flex-col">
        <span className="font-semibold text-base">{label}</span>
        {subLabel && <span className="text-sm text-gray-500">{subLabel}</span>}
      </div>

      <div className="flex items-center gap-3">
        <button
          disabled={value === min}
          className="w-8 h-8 border rounded-full text-lg disabled:opacity-40"
          onClick={() => onChange(value - 1)}
        >
          −
        </button>

        <span className="w-6 text-center">{value}</span>

        <button
          className="w-8 h-8 border rounded-full text-lg"
          onClick={() => onChange(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default CounterRow;
