"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, UserRound, X } from "lucide-react";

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
  variant?: "solid" | "hero";
}

export function PublicHeader({ user, activeSection, variant = "solid" }: PublicHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  if (user) {
    return (
      <header className="sticky top-0 z-50 border-b border-[#dce4ef] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 w-full max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2.5">
              <FlintIcon className="size-6" iconClassName="fill-[#091124]" />
              <span className="text-[15px] font-semibold tracking-tight text-[#091124]">Flint</span>
            </Link>

            <nav
              className="hidden items-center gap-5 text-[13px] font-[500] text-[#475569] sm:flex"
              aria-label="Authenticated Navigation"
            >
              <Link
                href="/"
                className={`transition-colors hover:text-[#091124] ${
                  activeSection === "dashboard" ? "font-semibold text-[#091124]" : ""
                }`}
              >
                Dashboard
              </Link>
              <Link
                href="/projects"
                className={`transition-colors hover:text-[#091124] ${
                  activeSection === "projects" ? "font-semibold text-[#091124]" : ""
                }`}
              >
                Projects
              </Link>
              <Link
                href="/docs"
                className={`transition-colors hover:text-[#091124] ${
                  activeSection === "docs" ? "font-semibold text-[#091124]" : ""
                }`}
              >
                Docs
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <UserMenu name={user.name} email={user.email} />
            </div>

            <div className="flex items-center gap-2 sm:hidden">
              <UserMenu name={user.name} email={user.email} />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-label="Toggle navigation menu"
                className="rounded-[7px] border border-[#dce4ef] p-1.5 text-[#334155]"
              >
                {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-b border-[#dce4ef] bg-[#f7f9fc] px-5 py-3 sm:hidden">
            <nav className="space-y-1 text-sm font-medium text-[#334155]">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-[6px] px-3 py-2 hover:bg-white hover:text-[#091124]"
              >
                Dashboard
              </Link>
              <Link
                href="/projects"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-[6px] px-3 py-2 hover:bg-white hover:text-[#091124]"
              >
                Projects
              </Link>
              <Link
                href="/docs"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-[6px] px-3 py-2 font-semibold text-[#091124] bg-white"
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
        const headerOffset = 72;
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

  if (variant === "hero") {
    return (
      <header className="relative z-30 w-full pt-5 sm:pt-7">
        <div className="mx-auto flex w-full max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Dark frosted icon badge + brand */}
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2.5 group whitespace-nowrap"
            aria-label="Flint Home"
          >
            <span className="flex size-9 items-center justify-center rounded-[9px] border border-white/15 bg-[#09143A]/85 shadow-[0_4px_14px_rgba(4,10,36,0.35)] backdrop-blur-md transition-colors group-hover:bg-[#0D1C4D]">
              <FlintIcon className="size-4.5" iconClassName="fill-white" />
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-white">Flint</span>
          </Link>

          {/* Center: Dark glassmorphic segmented navigation */}
          <nav
            aria-label="Main"
            className="hidden shrink-0 items-center gap-0.5 rounded-[10px] border border-white/15 bg-[#071133]/70 p-1 backdrop-blur-md md:flex"
          >
            <Link
              href="/#platform"
              onClick={(e) => handleAnchorClick(e, "platform")}
              className="whitespace-nowrap rounded-[7px] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#081235] shadow-xs transition-colors lg:px-3.5"
            >
              Platform
            </Link>
            <Link
              href="/#developers"
              onClick={(e) => handleAnchorClick(e, "developers")}
              className="whitespace-nowrap rounded-[7px] px-2.5 py-1.5 text-[13px] font-medium text-[#D6E3FF] transition-colors hover:bg-white/10 hover:text-white lg:px-3.5"
            >
              API &amp; SDK
            </Link>
            <Link
              href="/docs"
              className="whitespace-nowrap rounded-[7px] px-2.5 py-1.5 text-[13px] font-medium text-[#D6E3FF] transition-colors hover:bg-white/10 hover:text-white lg:px-3.5"
            >
              Docs
            </Link>
            <Link
              href="/security"
              className="whitespace-nowrap rounded-[7px] px-2.5 py-1.5 text-[13px] font-medium text-[#D6E3FF] transition-colors hover:bg-white/10 hover:text-white lg:px-3.5"
            >
              Security
            </Link>
            <Link
              href="/changelog"
              className="whitespace-nowrap rounded-[7px] px-2.5 py-1.5 text-[13px] font-medium text-[#D6E3FF] transition-colors hover:bg-white/10 hover:text-white lg:px-3.5"
            >
              Changelog
            </Link>
          </nav>

          {/* Right: Crisp white account square + start action */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/login"
              className="hidden lg:inline-flex items-center justify-center whitespace-nowrap rounded-[9px] border border-white/20 bg-white/10 px-3.5 h-9 text-[13px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/18"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              aria-label="Create account"
              className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-[9px] bg-white px-3.5 text-[13px] font-semibold text-[#081235] shadow-[0_4px_14px_rgba(4,10,36,0.28)] transition-colors hover:bg-[#EAF1FF]"
            >
              <UserRound className="size-3.5 shrink-0 text-[#1447E6]" aria-hidden="true" />
              <span>Get started</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex size-9 items-center justify-center rounded-[9px] border border-white/20 bg-[#071133]/75 text-white backdrop-blur-md md:hidden"
            >
              {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="mx-5 mt-3 rounded-[12px] border border-white/15 bg-[#071133]/95 p-4 backdrop-blur-lg md:hidden">
            <nav className="space-y-1.5 text-sm font-medium text-[#DCE7FF]">
              <Link
                href="/#platform"
                onClick={(e) => handleAnchorClick(e, "platform")}
                className="block rounded-[8px] bg-white/10 px-3 py-2 font-semibold text-white"
              >
                Platform
              </Link>
              <Link
                href="/#developers"
                onClick={(e) => handleAnchorClick(e, "developers")}
                className="block rounded-[8px] px-3 py-2 hover:bg-white/10 hover:text-white"
              >
                API &amp; SDK
              </Link>
              <Link
                href="/docs"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-[8px] px-3 py-2 hover:bg-white/10 hover:text-white"
              >
                Docs
              </Link>
              <Link
                href="/security"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-[8px] px-3 py-2 hover:bg-white/10 hover:text-white"
              >
                Security
              </Link>
              <Link
                href="/changelog"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-[8px] px-3 py-2 hover:bg-white/10 hover:text-white"
              >
                Changelog
              </Link>
              <div className="pt-2.5 border-t border-white/15 flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-9 items-center justify-center rounded-[8px] border border-white/20 bg-white/10 text-sm font-semibold text-white"
                >
                  Sign in
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#dce4ef] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-8 items-center justify-center rounded-[8px] bg-[#091124]">
              <FlintIcon className="size-4" iconClassName="fill-white" />
            </span>
            <span className="text-[15px] font-semibold tracking-tight text-[#091124]">Flint</span>
          </Link>

          <nav
            className="hidden items-center gap-1 rounded-[9px] border border-[#dce4ef] bg-[#f7f9fc] p-1 text-[13px] font-[500] text-[#475569] md:flex"
            aria-label="Main"
          >
            <Link
              href="/about"
              className={`rounded-[6px] px-3 py-1 transition-colors ${
                activeSection === "about"
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "hover:text-[#091124]"
              }`}
            >
              About
            </Link>
            <Link
              href="/#platform"
              onClick={(e) => handleAnchorClick(e, "platform")}
              className="rounded-[6px] px-3 py-1 transition-colors hover:text-[#091124]"
            >
              Platform
            </Link>
            <Link
              href="/docs"
              className={`rounded-[6px] px-3 py-1 transition-colors ${
                activeSection === "docs"
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "hover:text-[#091124]"
              }`}
            >
              Docs
            </Link>
            <Link
              href="/security"
              className={`rounded-[6px] px-3 py-1 transition-colors ${
                activeSection === "security"
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "hover:text-[#091124]"
              }`}
            >
              Security
            </Link>
            <Link
              href="/changelog"
              className={`rounded-[6px] px-3 py-1 transition-colors ${
                activeSection === "changelog"
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "hover:text-[#091124]"
              }`}
            >
              Changelog
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <Link href="/login" className="hidden sm:inline-flex">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </Link>
          <Link href="/register" className="hidden sm:inline-flex">
            <Button variant="cobalt" size="sm">
              Get started
            </Button>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="rounded-[7px] border border-[#dce4ef] p-1.5 text-[#334155] md:hidden"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-[#dce4ef] bg-[#f7f9fc] px-5 py-4 md:hidden">
          <nav className="space-y-1.5 text-sm font-medium text-[#334155]">
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-[7px] px-3 py-2 hover:bg-white hover:text-[#091124] ${
                activeSection === "about" ? "font-semibold text-[#091124] bg-white" : ""
              }`}
            >
              About
            </Link>
            <Link
              href="/#platform"
              onClick={(e) => handleAnchorClick(e, "platform")}
              className="block rounded-[7px] px-3 py-2 hover:bg-white hover:text-[#091124]"
            >
              Platform
            </Link>
            <Link
              href="/docs"
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-[7px] px-3 py-2 hover:bg-white hover:text-[#091124] ${
                activeSection === "docs" ? "font-semibold text-[#091124] bg-white" : ""
              }`}
            >
              Docs
            </Link>
            <Link
              href="/security"
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-[7px] px-3 py-2 hover:bg-white hover:text-[#091124] ${
                activeSection === "security" ? "font-semibold text-[#091124] bg-white" : ""
              }`}
            >
              Security
            </Link>
            <Link
              href="/changelog"
              onClick={() => setMobileMenuOpen(false)}
              className={`block rounded-[7px] px-3 py-2 hover:bg-white hover:text-[#091124] ${
                activeSection === "changelog" ? "font-semibold text-[#091124] bg-white" : ""
              }`}
            >
              Changelog
            </Link>
            <div className="pt-3 border-t border-[#dce4ef] flex flex-col gap-2">
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="secondary" size="sm" className="w-full justify-center">
                  Sign in
                </Button>
              </Link>
              <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="cobalt" size="sm" className="w-full justify-center">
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
