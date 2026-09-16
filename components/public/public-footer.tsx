"use client";

import Link from "next/link";
import React from "react";
import { FlintIcon } from "@/components/brand/logo";


export function PublicFooter() {
  return (
    <footer className="border-t border-[#2a2a31] bg-[#101010] py-16 text-[#a1a1aa]">
      <div className="w-full px-6 sm:px-8 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          {/* Brand Col */}
          <div className="lg:col-span-3">
            <Link href="/" className="flex items-center gap-2">
              <FlintIcon className="size-6" iconClassName="fill-white" />
              <span className="text-[14px] font-semibold tracking-tight text-white">Flint</span>
            </Link>
            <p className="mt-3 max-w-sm text-[13px] leading-[1.6] text-[#a1a1aa]">
              Developer-first feature flags and progressive rollouts. Built for teams that ship carefully without breaking production.
            </p>
            <div className="mt-6">
              <Link
                href="/status"
                className="inline-flex items-center gap-2 rounded-full border border-[#2a2a31] bg-[#16161a] px-3 py-1 text-[12px] text-[#a1a1aa] hover:text-white transition-colors"
              >
                <span className="size-2 rounded-full bg-[#10b981]" />
                <span>Systems operational</span>
              </Link>
            </div>
          </div>

          {/* Col 1: Product */}
          <div>
            <h4 className="font-mono text-[12px] font-semibold uppercase tracking-wider text-white">
              Product
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13px]">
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
            </ul>
          </div>

          {/* Col 2: Company */}
          <div>
            <h4 className="font-mono text-[12px] font-semibold uppercase tracking-wider text-white">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/devbytarun/Flint"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#2a2a31] pt-8 text-[12px] text-[#6b7280] sm:flex-row">
          <span>© {new Date().getFullYear()} Flint. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-[#a1a1aa]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#a1a1aa]">
              Terms of Service
            </Link>
            <Link href="/status" className="transition-colors hover:text-[#a1a1aa]">
              Status
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
