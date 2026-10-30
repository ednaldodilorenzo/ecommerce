import { Minus, Plus } from "lucide-react";
export function QuantityStepper({
  value,
  onChange,
  max = 99,
}: {
  value: number;
  onChange: (n: number) => void;
  max?: number;
}) {
  return (
    <div className="inline-flex items-center overflow-hidden rounded-control border border-line text-xs">
      <button
        type="button"
        className="grid size-11 place-items-center hover:bg-surface disabled:opacity-35"
        aria-label="Decrease quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={14} />
      </button>
      <output className="min-w-7 text-center tabular-nums" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        className="grid size-11 place-items-center hover:bg-surface disabled:opacity-35"
        aria-label="Increase quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={14} />
      </button>
    </div>
  );
}
