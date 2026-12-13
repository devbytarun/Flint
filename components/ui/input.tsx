import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
}

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      aria-invalid={invalid || undefined}
      className={cn(
        "h-10 w-full rounded-[8px] border bg-white px-3.5 py-2 text-[14px] text-[#091124]",
        "placeholder:text-[#64748B]",
        "transition-colors focus:border-[#1447E6] focus:outline-none focus:ring-2 focus:ring-[#1447E6]/15",
        invalid ? "border-[#E11D48]" : "border-[#DCE4EF] hover:border-[#CBD5E1]",
        "disabled:cursor-not-allowed disabled:bg-[#F7F9FC] disabled:text-[#64748B]",
        className,
      )}
      {...props}
    />
  );
}
