import type { ButtonHTMLAttributes } from "react";

import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "cobalt";
type ButtonSize = "sm" | "md";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#091124] text-white font-[600] hover:bg-[#132145] active:bg-[#091124] disabled:bg-[#e2e8f0] disabled:text-[#94a3b8] shadow-[0_1px_2px_rgba(9,17,36,0.08)]",
  cobalt:
    "bg-[#1447e6] text-white font-[600] hover:bg-[#0e36b5] active:bg-[#0c2d96] disabled:bg-[#cbd5e1] disabled:text-[#64748b] shadow-[0_2px_8px_rgba(20,71,230,0.22)]",
  secondary:
    "bg-white text-[#091124] font-[600] border border-[#dce4ef] hover:bg-[#f7f9fc] hover:border-[#cbd5e1] active:bg-[#edf2f7] shadow-[0_1px_2px_rgba(9,17,36,0.04)]",
  ghost: "text-[#334155] font-[500] hover:text-[#091124] hover:bg-[#f1f5fb]",
  danger: "bg-transparent border border-[#e11d48]/30 text-[#e11d48] font-[600] hover:bg-[#e11d48]/10",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3.5 text-[13px] rounded-[7px]",
  md: "h-10 px-5 text-[14px] rounded-[8px]",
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
        "inline-flex cursor-pointer items-center justify-center gap-2 transition-colors duration-150",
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
