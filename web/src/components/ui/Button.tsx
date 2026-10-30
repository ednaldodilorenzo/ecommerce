import type { ButtonHTMLAttributes } from "react";
import { LoaderCircle } from "lucide-react";
export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
};
const buttonVariants = {
  primary: "bg-primary text-white hover:bg-primary-hover",
  secondary: "border-line bg-white text-ink hover:bg-surface",
  ghost: "text-primary hover:bg-primary/5",
  danger: "border-red-200 bg-red-50 text-red-800 hover:bg-red-100",
};
export function Button({
  variant = "primary",
  loading = false,
  children,
  disabled,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      className={
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-control border border-transparent px-4 py-3 text-xs font-medium transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-primary/50 disabled:cursor-not-allowed disabled:opacity-45 " +
        buttonVariants[variant] +
        " " +
        className
      }
      aria-busy={loading}
    >
      {loading && (
        <LoaderCircle size={16} className="motion-safe:animate-spin" />
      )}
      {children}
    </button>
  );
}
