"use client";

import { ChevronDown, LogOut } from "lucide-react";

import { DropdownMenu, DropdownMenuTrigger, MenuContent, MenuItem } from "@/components/ui/menu";
import { logoutAction } from "@/server/actions/auth";

export function UserMenu({ name, email }: { name: string; email: string }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="flex cursor-pointer items-center gap-2 rounded-[8px] border border-transparent px-2 py-1 transition-colors hover:border-[#DCE4EF] hover:bg-[#F7F9FC] data-[state=open]:border-[#DCE4EF] data-[state=open]:bg-[#F7F9FC]"
      >
        <span
          aria-hidden="true"
          className="flex size-7 items-center justify-center rounded-full border border-[#DCE4EF] bg-[#F1F5FB] text-[12px] font-semibold text-[#091124]"
        >
          {initials || "U"}
        </span>
        <span className="hidden max-w-36 truncate text-[14px] font-medium text-[#334155] sm:inline">
          {name}
        </span>
        <ChevronDown aria-hidden="true" className="size-4 text-[#64748B]" />
      </DropdownMenuTrigger>

      <MenuContent>
        <div className="px-2.5 py-2">
          <p className="truncate text-[14px] font-semibold text-[#091124]">{name}</p>
          <p className="mt-0.5 truncate text-[13px] text-[#64748B]">{email}</p>
        </div>
        <div className="my-1 h-px bg-[#EDF2F7]" />
        <MenuItem
          danger
          onSelect={() => {
            void logoutAction();
          }}
        >
          <LogOut aria-hidden="true" className="size-4" />
          Sign out
        </MenuItem>
      </MenuContent>
    </DropdownMenu>
  );
}
