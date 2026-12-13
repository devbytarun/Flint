import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[12px] border border-[#DCE4EF] bg-white p-6 shadow-[0_1px_3px_rgba(9,17,36,0.03)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
