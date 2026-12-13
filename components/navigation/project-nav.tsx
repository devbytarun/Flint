"use client";

import { ArrowLeft, Flag, KeyRound, LayoutGrid, ScrollText, Settings2 } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Badge } from "@/components/ui/badge";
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

export function ProjectNav({
  slug,
  projectName,
  role,
}: {
  slug: string;
  projectName: string;
  role: string;
}) {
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
      {/* Desktop macOS-inspired Sidebar */}
      <aside
        aria-label="Project Sidebar"
        className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 flex-col border-r border-[#DCE4EF] bg-[#F7F9FC] px-4 py-6 lg:flex"
      >
        {/* Project Context Block inside Sidebar (Single Topbar Architecture) */}
        <div className="border-b border-[#DCE4EF] pb-5">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] transition-colors hover:text-[#091124]"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>All projects</span>
          </Link>

          <div className="mt-3 flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-[16px] font-semibold tracking-tight text-[#091124]">
                {projectName}
              </p>
              <p className="mt-0.5 truncate font-mono text-[13px] text-[#64748B]">/{slug}</p>
            </div>
            <Badge className="shrink-0">{role}</Badge>
          </div>
        </div>

        <nav aria-label="Project Sections" className="mt-5 flex-1">
          <ul className="space-y-1">
            {items.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-2.5 rounded-[8px] px-3 py-2 text-[14px] font-medium transition-colors",
                      active
                        ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)] ring-1 ring-[#DCE4EF]"
                        : "text-[#334155] hover:bg-white/60 hover:text-[#091124]",
                    )}
                  >
                    <item.icon
                      aria-hidden="true"
                      className={cn("size-4 shrink-0", active ? "text-[#1447E6]" : "text-[#64748B]")}
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      {/* Mobile Compact Project Context + Horizontal Segmented Tabs */}
      <div className="border-b border-[#DCE4EF] bg-[#F7F9FC] px-5 py-3 lg:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <Link
              href="/projects"
              className="text-[13px] font-medium text-[#475569] hover:text-[#091124]"
            >
              Projects
            </Link>
            <span className="text-[#94A3B8]">/</span>
            <span className="truncate text-[14px] font-semibold text-[#091124]">{projectName}</span>
          </div>
          <Badge>{role}</Badge>
        </div>

        <nav
          aria-label="Project Navigation"
          className="mt-3 flex items-center gap-1 overflow-x-auto pb-0.5"
        >
          {items.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 rounded-[7px] px-3 py-1.5 text-[13.5px] font-medium transition-colors",
                  active
                    ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)] ring-1 ring-[#DCE4EF]"
                    : "text-[#475569] hover:text-[#091124]",
                )}
              >
                <item.icon
                  aria-hidden="true"
                  className={cn("size-4", active ? "text-[#1447E6]" : "text-[#64748B]")}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
