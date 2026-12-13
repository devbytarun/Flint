import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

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
        "flex flex-col items-center rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] px-6 py-12 text-center",
        className,
      )}
    >
      {icon ? (
        <div className="flex size-12 items-center justify-center rounded-[10px] border border-[#DCE4EF] bg-white text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.04)]">
          {icon}
        </div>
      ) : null}
      <h3 className="mt-4 text-[16px] font-semibold text-[#091124]">{title}</h3>
      <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-[#475569]">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
