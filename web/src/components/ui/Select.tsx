import { forwardRef, type SelectHTMLAttributes } from "react";
export type SelectOption = { value: string; label: string };
export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  id: string;
  label: string;
  error?: string;
  options: readonly SelectOption[];
};
export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select(
    { id, label, error, options, className = "", ...props },
    ref,
  ) {
    return (
      <div className="my-5 flex flex-col gap-2">
        <label htmlFor={id} className="text-xs font-medium text-ink">
          {label}
        </label>
        <select
          {...props}
          ref={ref}
          id={id}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : props["aria-describedby"]}
          className={
            "min-h-11 rounded-control border bg-white px-3 text-sm text-ink focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary/40 " +
            (error ? "border-error" : "border-line") +
            " " +
            className
          }
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <small id={id + "-error"} role="alert" className="text-xs text-error">
            {error}
          </small>
        )}
      </div>
    );
  },
);
