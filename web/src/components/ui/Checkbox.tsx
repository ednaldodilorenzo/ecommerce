import { forwardRef, type InputHTMLAttributes } from "react";
export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
> & { id: string; label: string; error?: string };
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ id, label, error, className = "", ...props }, ref) {
    return (
      <div className="my-6">
        <label
          htmlFor={id}
          className="flex min-h-11 cursor-pointer items-center gap-3 text-xs"
        >
          <input
            {...props}
            id={id}
            ref={ref}
            type="checkbox"
            className={"size-4 accent-primary " + className}
            aria-invalid={!!error}
            aria-describedby={error ? id + "-error" : props["aria-describedby"]}
          />
          {label}
        </label>
        {error && (
          <small id={id + "-error"} role="alert" className="text-xs text-error">
            {error}
          </small>
        )}
      </div>
    );
  },
);
