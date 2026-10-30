import { forwardRef, type FocusEventHandler } from "react";
export type RadioOption = { value: string; label: string };
export type RadioGroupProps = {
  id: string;
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: FocusEventHandler<HTMLInputElement>;
  options: readonly RadioOption[];
  disabled?: boolean;
  error?: string;
};
export const RadioGroup = forwardRef<HTMLInputElement, RadioGroupProps>(
  function RadioGroup(
    { id, label, name, value, onChange, onBlur, options, disabled, error },
    ref,
  ) {
    const focusIndex = Math.max(
      0,
      options.findIndex((option) => option.value === value),
    );
    return (
      <fieldset
        disabled={disabled}
        className="my-6"
        aria-invalid={!!error}
        aria-describedby={error ? id + "-error" : undefined}
      >
        <legend className="mb-3 text-xs font-medium">{label}</legend>
        <div className="flex gap-3">
          {options.map((option, index) => (
            <label
              key={option.value}
              htmlFor={id + "-" + index}
              className="relative"
            >
              <input
                id={id + "-" + index}
                ref={index === focusIndex ? ref : undefined}
                name={name}
                type="radio"
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                onBlur={onBlur}
                disabled={disabled}
                aria-invalid={!!error}
                aria-describedby={error ? id + "-error" : undefined}
                className="peer sr-only"
              />
              <span className="grid size-11 cursor-pointer place-items-center rounded-control border border-line text-xs peer-checked:border-primary peer-checked:bg-primary/8 peer-checked:text-primary peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary/50 peer-disabled:cursor-not-allowed peer-disabled:opacity-45">
                {option.label}
              </span>
            </label>
          ))}
        </div>
        {error && (
          <small
            id={id + "-error"}
            role="alert"
            className="mt-2 block text-xs text-error"
          >
            {error}
          </small>
        )}
      </fieldset>
    );
  },
);
