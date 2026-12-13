"use client";

import Link from "next/link";
import { FlintIcon } from "@/components/brand/logo";

export function PublicFooter() {
  return (
    <footer className="border-t border-[#14224A] bg-[#060C22] py-16 text-[#94A3B8]">
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Col */}
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-[8px] border border-white/15 bg-[#0D1A45]">
                <FlintIcon className="size-4" iconClassName="fill-white" />
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-white">Flint</span>
            </Link>
            <p className="mt-4 max-w-sm text-[14px] leading-[1.6] text-[#9BB0D9]">
              Feature flags, deterministic SHA-256 rollouts, and instant killswitches built for engineering teams.
            </p>
            <div className="mt-6">
              <Link
                href="/status"
                className="inline-flex items-center gap-2 rounded-[7px] border border-[#1E3166] bg-[#0B163B] px-3 py-1.5 font-mono text-[12px] text-[#B8CCF5] transition-colors hover:border-[#2C4794] hover:text-white"
              >
                <span className="size-2 rounded-full bg-[#10B981]" aria-hidden="true" />
                <span>Systems operational</span>
              </Link>
            </div>
          </div>

          {/* Col 1: Platform */}
          <div>
            <h4 className="font-mono text-[12px] font-medium text-white">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link href="/docs" className="transition-colors hover:text-white">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/security" className="transition-colors hover:text-white">
                  Security
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="transition-colors hover:text-white">
                  Changelog
                </Link>
              </li>
              <li>
                <Link href="/status" className="transition-colors hover:text-white">
                  System status
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Resources */}
          <div>
            <h4 className="font-mono text-[12px] font-medium text-white">Resources</h4>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  Architecture
                </Link>
              </li>
              <li>
                <Link href="/login" className="transition-colors hover:text-white">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href="/register" className="transition-colors hover:text-white">
                  Create account
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/devbytarun/Flint"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  GitHub repository
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#14224A] pt-7 text-[12px] text-[#6E82AD] sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} Flint. Built for deterministic releases.</span>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-[#CBD5E1]">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#CBD5E1]">
              Terms
            </Link>
            <Link href="/status" className="transition-colors hover:text-[#CBD5E1]">
              Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
