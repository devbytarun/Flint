"use client";

import { Flag, KeyRound, LayoutGrid, ScrollText, Settings2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

export function projectNavItems(slug: string) {
  return [
    { href: `/project/${slug}`, label: "Overview", icon: LayoutGrid },
    { href: `/project/${slug}/flags`, label: "Flags", icon: Flag },
    { href: `/project/${slug}/keys`, label: "API keys", icon: KeyRound },
    { href: `/project/${slug}/audit`, label: "Audit log", icon: ScrollText },
    { href: `/project/${slug}/settings`, label: "Settings", icon: Settings2 },
  ];
}

export function ProjectNav({ slug }: { slug: string }) {
  const pathname = usePathname();
  const items = projectNavItems(slug);

  function isActive(href: string): boolean {
    if (href === `/project/${slug}`) {
      return pathname === href;
    }
    return pathname.startsWith(href);
  }

  return (
    <>
      {/* Desktop Sidebar (w-60 width, sticky under headers, clean docked border) */}
      <aside
        aria-label="Project Sidebar"
        className="sticky top-[104px] hidden h-[calc(100vh-6.5rem)] w-60 shrink-0 border-r border-[#e5e7eb] px-4 py-6 lg:block"
      >
        <ul className="space-y-1">
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2.5 rounded-[6px] px-3 py-2 text-[13px] font-[500] transition-colors",
                    active
                      ? "bg-[#111111] font-semibold text-white shadow-xs"
                      : "text-[#374151] hover:bg-[#f8f9fa] hover:text-[#111111]",
                  )}
                >
                  <item.icon aria-hidden="true" className={cn("size-4", active ? "text-white" : "text-[#6b7280]")} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Mobile Horizontal Tabs */}
      <nav
        aria-label="Project Navigation"
        className="flex items-center gap-1 overflow-x-auto border-b border-[#e5e7eb] py-2 lg:hidden"
      >
        {items.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-[13px] font-[500] transition-colors",
                active
                  ? "bg-[#111111] font-semibold text-white shadow-xs"
                  : "text-[#374151] hover:bg-[#f8f9fa] hover:text-[#111111]",
              )}
            >
              <item.icon aria-hidden="true" className={cn("size-3.5", active ? "text-white" : "text-[#6b7280]")} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
