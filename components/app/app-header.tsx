"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Logo } from "@/components/brand/logo";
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
    <header className="sticky top-0 z-30 border-b border-[#e5e7eb] bg-white/95 backdrop-blur-md">
      <div className="flex h-14 w-full items-center justify-between gap-4 px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6">
          <Logo href="/" />
          <nav className="hidden items-center gap-5 text-[13px] font-[500] text-[#6b7280] sm:flex" aria-label="Global">
            <Link
              href="/"
              className={`transition-colors hover:text-[#111111] ${
                isDashboard ? "font-semibold text-[#111111]" : ""
              }`}
            >
              Dashboard
            </Link>
            <Link
              href="/projects"
              className={`transition-colors hover:text-[#111111] ${
                isProjects ? "font-semibold text-[#111111]" : ""
              }`}
            >
              Projects
            </Link>
            <Link
              href="/docs"
              className={`transition-colors hover:text-[#111111] ${
                isDocs ? "font-semibold text-[#111111]" : ""
              }`}
            >
              Docs
            </Link>
          </nav>
          {children ? <div className="flex min-w-0 items-center border-l border-[#e5e7eb] pl-4">{children}</div> : null}
        </div>
        <UserMenu name={user.name} email={user.email} />
      </div>
    </header>
  );
}
