"use client";

import { useState } from "react";
import { Users } from "lucide-react";

import { BlueCurlAccent } from "@/components/landing/blue-curl";

const PRESETS = [
  { percent: 0, label: "0% Dark" },
  { percent: 10, label: "10% Canary" },
  { percent: 25, label: "25% Quarter" },
  { percent: 50, label: "50% Staged" },
  { percent: 100, label: "100% Global" },
];

const SIMULATED_USERS = [
  { id: "usr_01", name: "alex@acme.dev", bucket: 3 },
  { id: "usr_02", name: "sarah@north.io", bucket: 8 },
  { id: "usr_03", name: "dev@stripe.example", bucket: 14 },
  { id: "usr_04", name: "elena@nord.net", bucket: 19 },
  { id: "usr_05", name: "marcus@core.xyz", bucket: 24 },
  { id: "usr_06", name: "chen@byte.com", bucket: 29 },
  { id: "usr_07", name: "olivia@linear.app", bucket: 34 },
  { id: "usr_08", name: "david@grid.internal", bucket: 41 },
  { id: "usr_09", name: "zack@atelier.design", bucket: 47 },
  { id: "usr_10", name: "maya@edge.sh", bucket: 52 },
  { id: "usr_11", name: "lucas@repo.corp", bucket: 58 },
  { id: "usr_12", name: "sofia@model.tech", bucket: 63 },
];

export function BentoShowcase() {
  const [percent, setPercent] = useState<number>(25);
  const [hoveredBucket, setHoveredBucket] = useState<{ name: string; bucket: number } | null>(null);

  const servedCount = SIMULATED_USERS.filter((u) => u.bucket < percent).length;

  return (
    <section className="relative overflow-hidden border-b border-[#DCE4EF] bg-[#F7F9FC] py-16 sm:py-22">
      {/* Subtle Blueprint Dots + Blue Curly Line Flourishes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flint-blueprint-grid-subtle opacity-60"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="display-md text-balance text-[#091124]">
              Deterministic rollouts with an exact audit trail.
            </h2>
            <p className="body-md mt-2.5 text-[16px] text-[#334155]">
              Ramp percentages monotonically using SHA-256 hashing while recording every change as a structured diff.
            </p>
          </div>
          <BlueCurlAccent variant="double-loop" className="hidden h-16 w-48 lg:block" />
        </div>

        <div className="mt-10 grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* Deterministic Rollout Ring */}
          <div className="rounded-[12px] border border-[#DCE4EF] bg-white p-6 shadow-[0_6px_20px_rgba(20,71,230,0.05)] lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-[17px] font-semibold text-[#0F172A]">
                  Deterministic SHA-256 rollout ring
                </h3>
                <p className="mt-1 text-[14px] text-[#475569]">
                  Raise traffic smoothly without reshuffling users who already received the feature.
                </p>
              </div>
              <span className="font-mono text-[22px] font-semibold text-[#1447E6] tabular">
                {percent}%
              </span>
            </div>

            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-[6px] border border-[#E6E8ED] bg-[#F1F5FB]">
              <div
                className="h-full bg-[#2388FF] transition-all duration-200 ease-out"
                style={{ width: `${percent}%` }}
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF2F7] pb-4">
              <div className="flex flex-wrap gap-1.5">
                {PRESETS.map((p) => (
                  <button
                    key={p.percent}
                    type="button"
                    onClick={() => setPercent(p.percent)}
                    className={`rounded-[7px] px-3 py-1 text-[13px] font-medium transition-colors ${
                      percent === p.percent
                        ? "bg-[#0F172A] text-white"
                        : "border border-[#E6E8ED] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1]"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <label className="flex items-center gap-2.5 text-[13px] text-[#334155]">
                <span className="font-mono text-[12.5px]">Ramp</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={percent}
                  onChange={(e) => setPercent(Number(e.target.value))}
                  className="h-1.5 w-28 cursor-pointer accent-[#2388FF]"
                  aria-label="Rollout percentage slider"
                />
              </label>
            </div>

            <div className="mt-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[13px] text-[#334155]">
                <span className="inline-flex items-center gap-1.5 font-mono text-[13px] font-medium text-[#0F172A]">
                  <Users className="size-4 text-[#2388FF]" aria-hidden="true" />
                  {servedCount} / {SIMULATED_USERS.length} subjects served
                </span>
                <span className="font-mono text-[12.5px] text-[#475569]">
                  {hoveredBucket
                    ? `bucket #${hoveredBucket.bucket} · ${hoveredBucket.name}`
                    : "Hover any bucket"}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-6 gap-1.5 sm:grid-cols-12">
                {SIMULATED_USERS.map((user) => {
                  const isServed = user.bucket < percent;
                  return (
                    <button
                      key={user.id}
                      type="button"
                      onMouseEnter={() => setHoveredBucket(user)}
                      onFocus={() => setHoveredBucket(user)}
                      onMouseLeave={() => setHoveredBucket(null)}
                      onBlur={() => setHoveredBucket(null)}
                      className={`flex h-8 w-full items-center justify-center rounded-[6px] border font-mono text-[12.5px] font-medium tabular transition-colors ${
                        isServed
                          ? "border-[#2388FF] bg-[#2388FF] text-white"
                          : "border-[#E6E8ED] bg-[#F8FAFC] text-[#334155] hover:border-[#CBD5E1]"
                      }`}
                      aria-label={`Bucket ${user.bucket} (${user.name}): ${isServed ? "served" : "held"}`}
                    >
                      {user.bucket}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Audit Diff Summary Tile */}
          <div className="rounded-[12px] border border-[#DCE4EF] bg-white p-6 shadow-[0_6px_20px_rgba(20,71,230,0.05)] lg:col-span-5">
            <h3 className="text-[17px] font-semibold text-[#0F172A]">
              Exact configuration diffs
            </h3>
            <p className="mt-1 text-[14px] text-[#475569]">
              Every flag toggle and rule change records the acting teammate and exact before/after JSON state.
            </p>

            <div className="mt-4 overflow-hidden rounded-[10px] border border-[#272A34] bg-[#111317] p-4 font-mono text-[13px] leading-[1.6]">
              <div className="flex items-center justify-between border-b border-[#272A34] pb-2 text-[12px] text-[#94A3B8]">
                <span className="text-[#60A5FA]">flag_config.updated</span>
                <span>tarun@flint.dev</span>
              </div>
              <div className="mt-2.5 space-y-0.5">
                <div className="text-[#FB7185]">- rolloutPercent: 10</div>
                <div className="text-[#34D399]">+ rolloutPercent: 25</div>
                <div className="text-[#93C5FD]">&nbsp; environment: &quot;production&quot;</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
