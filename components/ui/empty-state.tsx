import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Compact, intentional empty state pattern:
 * subtle border, centered icon badge, title, concise explanation, and primary action.
 */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] px-6 py-10 text-center sm:py-12 shadow-[0_1px_2px_rgba(0,0,0,0.02)]",
        className,
      )}
    >
      {icon ? (
        <div className="flex size-11 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          {icon}
        </div>
      ) : null}
      <h3 className="mt-4 text-[15px] font-[600] text-[#111111]">{title}</h3>
      <p className="mt-1.5 max-w-sm text-[13px] leading-relaxed text-[#6b7280]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
