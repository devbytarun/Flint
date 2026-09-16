import type { ButtonHTMLAttributes } from "react";

import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "sm" | "md";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#111111] text-white font-[600] hover:bg-[#242424] active:bg-[#242424] disabled:bg-[#e5e7eb] disabled:text-[#898989] shadow-[0_1px_2px_rgba(0,0,0,0.05)]",
  secondary:
    "bg-white text-[#111111] font-[600] border border-[#e5e7eb] hover:bg-[#f8f9fa] hover:border-[#d1d5db] active:bg-[#f3f4f6] shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
  ghost: "text-[#374151] font-[500] hover:text-[#111111] hover:bg-[#f3f4f6]",
  danger: "bg-transparent border border-[#ef4444]/30 text-[#ef4444] font-[600] hover:bg-[#ef4444]/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-[13px] rounded-md",
  md: "h-10 px-5 text-[14px] rounded-md",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner and disables interaction while true. */
  loading?: boolean;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-md transition-colors duration-150",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {loading ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : null}
      {children}
    </button>
  );
}
