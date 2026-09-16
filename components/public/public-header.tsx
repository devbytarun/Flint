"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import { UserMenu } from "@/components/app/user-menu";
import { FlintIcon } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

interface PublicHeaderProps {
  user?: { id?: string; name: string; email: string } | null;
  activeSection?:
    | "dashboard"
    | "projects"
    | "product"
    | "docs"
    | "changelog"
    | "security"
    | "about";
}

export function PublicHeader({ user, activeSection }: PublicHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (user) {
    // Authenticated Navigation Header
    return (
      <header className="sticky top-0 z-50 border-b border-[#e5e7eb] bg-white/95 backdrop-blur-md">
        <div className="flex h-14 w-full items-center justify-between px-6 sm:px-8 lg:px-12">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <FlintIcon className="size-6" iconClassName="fill-[#111111]" />
              <span className="text-[14px] font-semibold tracking-tight text-[#111111]">Flint</span>
            </Link>

            <nav className="hidden items-center gap-5 text-[13px] font-[500] text-[#6b7280] sm:flex" aria-label="Authenticated Navigation">
              <Link
                href="/"
                className={`transition-colors hover:text-[#111111] ${
                  activeSection === "dashboard" ? "font-semibold text-[#111111]" : ""
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/projects"
                className={`transition-colors hover:text-[#111111] ${
                  activeSection === "projects" ? "font-semibold text-[#111111]" : ""
                }`}
              >
                Projects
              </Link>
              <Link
                href="/docs"
                className={`transition-colors hover:text-[#111111] ${
                  activeSection === "docs" ? "font-semibold text-[#111111]" : ""
                }`}
              >
                Docs
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Desktop User Menu */}
            <div className="hidden sm:block">
              <UserMenu name={user.name} email={user.email} />
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 sm:hidden">
              <UserMenu name={user.name} email={user.email} />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="rounded-md border border-[#e5e7eb] p-1.5 text-[#374151]"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer for Logged-In Users */}
        {mobileMenuOpen && (
          <div className="border-b border-[#e5e7eb] bg-[#f8f9fa] px-6 py-3 sm:hidden">
            <nav className="space-y-1 text-sm font-medium text-[#374151]">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-md px-3 py-2 hover:bg-white hover:text-[#111111]"
              >
                Dashboard
              </Link>
              <Link
                href="/projects"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-md px-3 py-2 hover:bg-white hover:text-[#111111]"
              >
                Projects
              </Link>
              <Link
                href="/docs"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-md px-3 py-2 font-semibold text-[#111111] bg-white shadow-xs"
              >
                Docs
              </Link>
            </nav>
          </div>
        )}
      </header>
    );
  }

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (typeof window !== "undefined" && window.location.pathname === "/") {
      const target = document.getElementById(hash);
      if (target) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: Math.max(0, offsetPosition),
          behavior: "smooth",
        });
        window.history.pushState(null, "", `#${hash}`);
        setMobileMenuOpen(false);
      }
    }
  };

  // Logged-Out Public Marketing Header
  return (
    <header className="sticky top-0 z-50 border-b border-[#e5e7eb] bg-white/95 backdrop-blur-md">
      <div className="flex h-16 w-full items-center justify-between px-6 sm:px-8 lg:px-12">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <FlintIcon className="size-6" iconClassName="fill-[#111111]" />
            <span className="text-[14px] font-semibold tracking-tight text-[#111111]">Flint</span>
          </Link>

          <nav className="hidden items-center gap-6 text-[14px] font-[500] text-[#6b7280] md:flex" aria-label="Main">
            <Link
              href="/about"
              className={`transition-colors hover:text-[#111111] ${
                activeSection === "about" ? "font-semibold text-[#111111]" : ""
              }`}
            >
              About
            </Link>
            <Link
              href="/#how-it-works"
              onClick={(e) => handleAnchorClick(e, "how-it-works")}
              className="transition-colors hover:text-[#111111]"
            >
              How it works
            </Link>
            <Link
              href="/docs"
              className={`transition-colors hover:text-[#111111] ${
                activeSection === "docs" ? "font-semibold text-[#111111]" : ""
              }`}
            >
              Docs
            </Link>
            <Link
              href="/security"
              className={`transition-colors hover:text-[#111111] ${
                activeSection === "security" ? "font-semibold text-[#111111]" : ""
              }`}
            >
              Security
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden sm:inline-flex">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </Link>
          <Link href="/register" className="hidden sm:inline-flex">
            <Button size="sm">Get started</Button>
          </Link>

          {/* Mobile hamburger button for logged out users */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-md border border-[#e5e7eb] p-1.5 text-[#374151] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer for Logged-Out Users */}
      {mobileMenuOpen && (
        <div className="border-b border-[#e5e7eb] bg-[#f8f9fa] px-6 py-4 md:hidden">
          <nav className="space-y-2 text-sm font-medium text-[#374151]">
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-md px-3 py-2 hover:bg-white hover:text-[#111111] ${
                activeSection === "about" ? "font-semibold text-[#111111] bg-white shadow-xs" : ""
              }`}
            >
              About
            </Link>
            <Link
              href="/#how-it-works"
              onClick={(e) => handleAnchorClick(e, "how-it-works")}
              className="block rounded-md px-3 py-2 hover:bg-white hover:text-[#111111]"
            >
              How it works
            </Link>
            <Link
              href="/docs"
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-md px-3 py-2 hover:bg-white hover:text-[#111111] ${
                activeSection === "docs" ? "font-semibold text-[#111111] bg-white shadow-xs" : ""
              }`}
            >
              Docs
            </Link>
            <Link
              href="/security"
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-md px-3 py-2 hover:bg-white hover:text-[#111111] ${
                activeSection === "security" ? "font-semibold text-[#111111] bg-white shadow-xs" : ""
              }`}
            >
              Security
            </Link>
            <div className="pt-3 border-t border-[#e5e7eb] flex flex-col gap-2">
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" size="sm" className="w-full justify-center">
                  Sign in
                </Button>
              </Link>
              <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button size="sm" className="w-full justify-center">
                  Get started
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
