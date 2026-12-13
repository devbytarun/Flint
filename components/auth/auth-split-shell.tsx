"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { FlintIcon, Logo } from "@/components/brand/logo";

export function AuthSplitShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/login";
  const isRegister = pathname.startsWith("/register");

  return (
    <div className="relative flex min-h-svh w-full flex-col overflow-x-hidden bg-white text-[#091124] lg:flex-row">
      {/* Side Image Panel — Slides smoothly Left <-> Right on lg+ between Sign In and Sign Up */}
      <aside
        className={`hidden w-1/2 shrink-0 p-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex xl:p-6 ${
          isRegister ? "lg:translate-x-full" : "lg:translate-x-0"
        }`}
      >
        <div className="relative h-full min-h-[calc(100svh-3rem)] w-full overflow-hidden rounded-[22px] border border-[#E2E8F0] bg-[#EEF4FF]">
          <Image
            src="/images/flint-auth-visual.jpg"
            alt="Translucent cobalt sapphire glass waves intersecting sculpted architectural stone ribs"
            width={864}
            height={1152}
            priority
            className="h-full w-full object-cover"
          />

          {/* Subtle legibility gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060E28]/78 via-[#060E28]/10 to-[#060E28]/25"
          />

          {/* Top Brand Badge */}
          <div className="absolute left-6 top-6 flex items-center gap-2.5 rounded-[10px] border border-white/25 bg-[#071133]/55 px-3.5 py-2 backdrop-blur-md">
            <FlintIcon className="size-4" iconClassName="fill-white" />
            <span className="text-[14px] font-semibold tracking-tight text-white">Flint</span>
          </div>

          {/* Bottom Caption */}
          <div className="absolute inset-x-7 bottom-7 text-white">
            <p className="text-[22px] font-semibold leading-[1.24] tracking-[-0.02em]">
              {isRegister
                ? "Isolated environments from day one."
                : "Ship dark. Control every release."}
            </p>
            <p className="mt-2 max-w-md text-[14px] leading-relaxed text-[#E2ECFF]">
              {isRegister
                ? "Create a project to provision development, staging, and production automatically."
                : "Deterministic SHA-256 rollouts, attribute targeting, and instant killswitches."}
            </p>
          </div>
        </div>
      </aside>

      {/* Form Panel — Slides inversely Right <-> Left on lg+ (stays static x=0 on mobile) */}
      <main
        id="main-content"
        className={`flex w-full shrink-0 flex-col bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:w-1/2 ${
          isRegister ? "lg:-translate-x-full" : "lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between px-6 pt-6 sm:px-10">
          <Logo />
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="inline-flex rounded-[9px] border border-[#DCE4EF] bg-[#F7F9FC] p-1"
          >
            <Link
              href="/login"
              role="tab"
              aria-selected={!isRegister}
              className={`rounded-[6px] px-3.5 py-1 text-[13.5px] font-medium transition-colors ${
                !isRegister
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "text-[#475569] hover:text-[#091124]"
              }`}
            >
              Sign In
            </Link>
            <Link
              href="/register"
              role="tab"
              aria-selected={isRegister}
              className={`rounded-[6px] px-3.5 py-1 text-[13.5px] font-medium transition-colors ${
                isRegister
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "text-[#475569] hover:text-[#091124]"
              }`}
            >
              Sign Up
            </Link>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 pb-16 pt-6 sm:px-10">
          <div className="w-full max-w-[390px]">{children}</div>
        </div>
      </main>
    </div>
  );
}
