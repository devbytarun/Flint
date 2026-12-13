"use client";

import { Plus } from "lucide-react";
import { FlintIcon } from "@/components/brand/logo";

/**
 * Auth split-screen visual in pure white + cobalt + mineral stone:
 * 3x3 rounded-square bento mosaic matching the clean editorial auth layout
 * without purple gradients or filler hype.
 */
export function AuthVisual() {
  return (
    <div
      aria-hidden="true"
      className="grid h-full w-full grid-cols-3 grid-rows-3 gap-3 rounded-[24px] bg-[#F4F6FA] p-3 border border-[#E8EAEE]"
    >
      {/* Row 1, Col 1 — Subtle geometric grid tile */}
      <div className="relative overflow-hidden rounded-[18px] border border-[#E2E8F0] bg-[#E8EEF8] p-4">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, #CBD8EE 0, #CBD8EE 22%, transparent 23%), radial-gradient(circle at 75% 70%, #B8CBE8 0, #B8CBE8 22%, transparent 23%)",
            backgroundSize: "56px 56px",
          }}
        />
      </div>

      {/* Row 1, Col 2 — Soft Sky Cobalt editorial tile */}
      <div className="flex flex-col justify-between rounded-[18px] bg-[#DCEBFF] p-5 text-[#091124]">
        <div
          className="h-8 w-full opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(#1447E6 1px, transparent 1px)",
            backgroundSize: "10px 10px",
          }}
        />
        <p className="text-[17px] font-semibold leading-[1.28] tracking-[-0.02em]">
          Ship dark.
          <br />
          Release safely.
        </p>
      </div>

      {/* Row 1, Col 3 — Minimal architectural slate */}
      <div className="rounded-[18px] border border-[#E2E8F0] bg-white p-4 flex flex-col justify-end">
        <span className="font-mono text-[12px] font-medium text-[#64748B]">env: prod</span>
        <span className="mt-1 font-mono text-[14px] font-semibold text-[#091124]">25% rollout</span>
      </div>

      {/* Row 2, Col 1 — Subtle pattern */}
      <div className="rounded-[18px] border border-[#E2E8F0] bg-white p-4 flex flex-col justify-between">
        <Plus className="size-4 text-[#94A3B8]" />
        <span className="font-mono text-[12.5px] font-medium text-[#334155]">
          SHA-256 ring
        </span>
      </div>

      {/* Row 2, Col 2 — Center Brand Emblem Tile (Cobalt) */}
      <div className="flex items-center justify-center rounded-[18px] bg-[#1D63FF] shadow-[0_10px_28px_rgba(29,99,255,0.22)]">
        <div className="flex size-16 items-center justify-center rounded-[16px] bg-white/15 backdrop-blur-xs">
          <FlintIcon className="size-9" iconClassName="fill-white" />
        </div>
      </div>

      {/* Row 2, Col 3 — Warm Mineral Stone statement tile */}
      <div className="flex flex-col justify-between rounded-[18px] bg-[#F5F2E8] p-5 text-[#091124]">
        <Plus className="size-4 text-[#64748B]" />
        <p className="text-[16px] font-semibold leading-[1.3] tracking-[-0.02em]">
          Instant killswitch per environment
        </p>
      </div>

      {/* Row 3, Col 1 — Warm Mineral Stone statement tile */}
      <div className="flex flex-col justify-between rounded-[18px] bg-[#F5F2E8] p-5 text-[#091124]">
        <Plus className="size-4 text-[#64748B]" />
        <p className="text-[16px] font-semibold leading-[1.3] tracking-[-0.02em]">
          Control every rollout
        </p>
      </div>

      {/* Row 3, Col 2 — Subtle architectural pattern */}
      <div className="relative overflow-hidden rounded-[18px] border border-[#E2E8F0] bg-[#E8EEF8] p-4 flex items-end">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(20,71,230,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,71,230,0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <span className="relative font-mono text-[12px] font-medium text-[#1E3A8A]">
          Audit log ready
        </span>
      </div>

      {/* Row 3, Col 3 — Deep Obsidian contrast tile */}
      <div className="flex flex-col justify-between rounded-[18px] bg-[#0B1224] p-5 text-white">
        <span className="inline-flex w-fit items-center gap-1.5 font-mono text-[12px] text-[#93C5FD]">
          <span className="size-1.5 rounded-full bg-[#34D399]" />
          Active
        </span>
        <span className="font-mono text-[13px] text-[#E2E8F0]">Zero redeploy</span>
      </div>
    </div>
  );
}
