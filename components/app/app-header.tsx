"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { FlintIcon } from "@/components/brand/logo";
import { UserMenu } from "@/components/app/user-menu";
import type { User } from "@/db/schema";

export function AppHeader({
  user,
  children,
}: {
  user: Pick<User, "name" | "email">;
  children?: React.ReactNode;
}) {
  const pathname = usePathname() || "";
  const isDashboard = pathname === "/";
  const isProjects = pathname.startsWith("/projects") || pathname.startsWith("/project");
  const isDocs = pathname.startsWith("/docs");

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE4EF] bg-white/95 backdrop-blur-md">
      <div className="flex h-14 w-full items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <Link href="/" className="inline-flex shrink-0 items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-[8px] bg-[#091124]">
              <FlintIcon className="size-4" iconClassName="fill-white" />
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-[#091124]">Flint</span>
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-[9px] border border-[#DCE4EF] bg-[#F7F9FC] p-1 text-[13.5px] font-medium text-[#475569] sm:flex"
            aria-label="Global"
          >
            <Link
              href="/"
              className={`rounded-[6px] px-3 py-1 transition-colors ${
                isDashboard
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "hover:text-[#091124]"
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/projects"
              className={`rounded-[6px] px-3 py-1 transition-colors ${
                isProjects
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "hover:text-[#091124]"
              }`}
            >
              Projects
            </Link>
            <Link
              href="/docs"
              className={`rounded-[6px] px-3 py-1 transition-colors ${
                isDocs
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "hover:text-[#091124]"
              }`}
            >
              Docs
            </Link>
          </nav>

          {children ? (
            <div className="flex min-w-0 items-center border-l border-[#DCE4EF] pl-4">{children}</div>
          ) : null}
        </div>
        <UserMenu name={user.name} email={user.email} />
      </div>
    </header>
  );
}
