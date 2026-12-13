"use client";

import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const contentClasses =
  "flint-menu z-50 min-w-48 overflow-hidden rounded-[10px] border border-[#DCE4EF] bg-white p-1.5 shadow-[0_12px_32px_rgba(9,17,36,0.12)] " +
  "data-[state=open]:animate-[flint-fade-in_120ms_ease-out]";

const itemBase =
  "flex cursor-pointer select-none items-center gap-2 rounded-[7px] px-2.5 py-2 text-[14px] text-[#334155] outline-none transition-colors hover:bg-[#F7F9FC] hover:text-[#091124] data-[disabled]:pointer-events-none data-[disabled]:opacity-50";

export function MenuContent({
  children,
  align = "end",
  className,
}: {
  children: ReactNode;
  align?: "start" | "center" | "end";
  className?: string;
}) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        align={align}
        sideOffset={6}
        className={cn(contentClasses, className)}
      >
        {children}
      </DropdownMenuPrimitive.Content>
    </DropdownMenuPrimitive.Portal>
  );
}

export function MenuItem({
  children,
  onSelect,
  danger = false,
}: {
  children: ReactNode;
  onSelect?: () => void;
  danger?: boolean;
}) {
  return (
    <DropdownMenuPrimitive.Item
      onSelect={onSelect}
      className={cn(itemBase, danger && "text-[#E11D48] hover:bg-[#FFF1F2] hover:text-[#E11D48]")}
    >
      {children}
    </DropdownMenuPrimitive.Item>
  );
}
