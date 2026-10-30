import { forwardRef, type ReactNode, type InputHTMLAttributes } from "react";
export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & {
    label: string;
    startIcon?: ReactNode;
    endIcon?: ReactNode;
    error?: string;
    id: string;
  }
>(function Input(
  { label, error, id, startIcon, endIcon, className = "", ...props },
  ref,
) {
  return (
    <div className="my-5 flex flex-col gap-2">
      <label className="text-xs font-medium text-ink" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        {startIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 grid place-items-center text-muted"
          >
            {startIcon}
          </span>
        )}
        <input
          {...props}
          ref={ref}
          id={id}
          className={
            "w-full min-h-11 rounded-control border bg-white px-3 py-3 text-sm text-ink placeholder:text-muted/70 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-primary/40 " +
            (error ? "border-error" : "border-line") +
            (startIcon ? " pl-10" : "") +
            (endIcon ? " pr-10" : "") +
            " " +
            className
          }
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : props["aria-describedby"]}
        />
        {endIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-3 grid place-items-center text-muted"
          >
            {endIcon}
          </span>
        )}
      </div>
      {error && (
        <small id={id + "-error"} role="alert" className="text-xs text-error">
          {error}
        </small>
      )}
    </div>
  );
});
