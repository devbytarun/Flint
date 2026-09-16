"use client";

import { motion } from "motion/react";
import React, { useState } from "react";

const STAGES = [
  { percent: 0, label: "0% Dark" },
  { percent: 10, label: "10% Canary" },
  { percent: 25, label: "25% Quarter" },
  { percent: 50, label: "50% Staged" },
  { percent: 100, label: "100% Global" },
];

export function HeroProductMockup() {
  const [selectedEnv, setSelectedEnv] = useState<"production" | "staging" | "development">("production");
  const [enabled, setEnabled] = useState(true);
  const [rollout, setRollout] = useState(25);
  const [activeTab, setActiveTab] = useState<"overview" | "targeting" | "audit">("overview");

  return (
    <div className="flint-mockup overflow-hidden rounded-[14px] border border-[#e5e7eb] bg-white shadow-[0_8px_24px_rgba(0,0,0,0.05),0_1px_2px_rgba(0,0,0,0.04)]">
      {/* Mockup Topbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e7eb] bg-[#f8f9fa] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="flex size-2 rounded-full bg-[#10b981]" aria-hidden="true" />
          <span className="font-mono text-[12px] font-semibold text-[#111111]">flint-app</span>
          <span className="text-[#898989]">/</span>
          <span className="font-mono text-[12px] text-[#374151]">flags</span>
        </div>

        {/* Environment Selector Pills */}
        <div className="flex items-center rounded-md border border-[#e5e7eb] bg-white p-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
          {(["production", "staging", "development"] as const).map((env) => (
            <button
              key={env}
              type="button"
              onClick={() => setSelectedEnv(env)}
              className={`rounded-[4px] px-2 py-0.5 text-[11px] font-medium capitalize transition-colors ${
                selectedEnv === env
                  ? "bg-[#111111] text-white shadow-xs"
                  : "text-[#6b7280] hover:text-[#111111]"
              }`}
            >
              {env}
            </button>
          ))}
        </div>
      </div>

      {/* Mockup Header & Flag Title */}
      <div className="border-b border-[#e5e7eb] p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#3b82f6] bg-[#dbeafe] px-1.5 py-0.5 rounded">
                Boolean Flag
              </span>
              <span className="font-mono text-[11px] text-[#6b7280]">key: new_dashboard</span>
            </div>
            <h3 className="mt-1.5 text-base font-semibold tracking-tight text-[#111111] sm:text-[17px]">
              Next-Gen Analytics Dashboard
            </h3>
            <p className="mt-0.5 text-[12px] text-[#6b7280]">
              Gradual rollout with instant killswitch.
            </p>
          </div>

          {/* Toggle Switch */}
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] font-semibold text-[#111111]">
              {enabled ? "ON" : "OFF"}
            </span>
            <button
              type="button"
              onClick={() => setEnabled(!enabled)}
              className={`flex h-5 w-9 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-200 ${
                enabled ? "bg-[#111111]" : "bg-[#e5e7eb]"
              }`}
              aria-label="Toggle flag"
            >
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`size-4 rounded-full bg-white shadow-sm ${
                  enabled ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>

        {/* Sub Navigation (Fixed border-b-2 to prevent any layout shifting) */}
        <div className="mt-4 flex items-center gap-4 text-[12px] font-medium text-[#6b7280]">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={`border-b-2 pb-1.5 transition-colors ${
              activeTab === "overview"
                ? "border-[#111111] font-semibold text-[#111111]"
                : "border-transparent text-[#6b7280] hover:text-[#111111]"
            }`}
          >
            Rollout &amp; Bucketing
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("targeting")}
            className={`border-b-2 pb-1.5 transition-colors ${
              activeTab === "targeting"
                ? "border-[#111111] font-semibold text-[#111111]"
                : "border-transparent text-[#6b7280] hover:text-[#111111]"
            }`}
          >
            Targeting Rules
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("audit")}
            className={`border-b-2 pb-1.5 transition-colors ${
              activeTab === "audit"
                ? "border-[#111111] font-semibold text-[#111111]"
                : "border-transparent text-[#6b7280] hover:text-[#111111]"
            }`}
          >
            Audit Trail
          </button>
        </div>
      </div>

      {/* Main Tab Content (Fixed Height to ensure 0 layout shifting) */}
      <div className="p-4 sm:p-5">
        <div className="h-[120px] flex flex-col justify-between">
          {activeTab === "overview" && (
            <div className="flex h-full flex-col justify-between">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold text-[#111111]">Progressive Rollout</span>
                  <p className="text-[11px] text-[#6b7280]">
                    Deterministic SHA-256 hash ring allocations.
                  </p>
                </div>
                <span className="font-mono text-xl font-bold text-[#111111] tabular">
                  {enabled ? `${rollout}%` : "0%"}
                </span>
              </div>

              {/* Rollout Visual Bar */}
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#f3f4f6] p-0.5 border border-[#e5e7eb]">
                <motion.div
                  className="h-full rounded-full bg-[#111111]"
                  animate={{ width: enabled ? `${rollout}%` : "0%" }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </div>

              {/* Preset Stage Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1">
                  {STAGES.map((s) => (
                    <button
                      key={s.percent}
                      type="button"
                      onClick={() => {
                        setRollout(s.percent);
                        if (!enabled) setEnabled(true);
                      }}
                      className={`rounded-[5px] border px-2 py-0.5 text-[11px] font-medium transition-all ${
                        rollout === s.percent && enabled
                          ? "border-[#111111] bg-[#111111] text-white shadow-xs"
                          : "border-[#e5e7eb] bg-[#f8f9fa] text-[#374151] hover:border-[#d1d5db] hover:bg-white"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <span className="font-mono text-[10px] text-[#6b7280]">
                  {enabled ? `${rollout}% traffic` : "Dark ship (0%)"}
                </span>
              </div>
            </div>
          )}

          {activeTab === "targeting" && (
            <div className="flex h-full flex-col justify-center space-y-2.5 text-xs">
              <div className="flex items-center justify-between rounded-[6px] border border-[#e5e7eb] bg-[#f8f9fa] p-2.5">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[#111111]">RULE 1</span>
                  <span className="text-[#374151]">
                    user.plan <span className="font-mono font-semibold">IN [&apos;pro&apos;, &apos;enterprise&apos;]</span>
                  </span>
                </div>
                <span className="rounded bg-[#10b981]/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#10b981]">
                  ON (100%)
                </span>
              </div>

              <div className="flex items-center justify-between rounded-[6px] border border-[#e5e7eb] bg-white p-2.5 text-[#6b7280]">
                <span>DEFAULT FALLBACK</span>
                <span className="font-mono font-semibold text-[#111111]">{rollout}% ROLLOUT</span>
              </div>
            </div>
          )}

          {activeTab === "audit" && (
            <div className="flex h-full flex-col justify-center space-y-2 text-xs">
              {[
                { actor: "alex@company.com", action: "Ramped rollout to 25%", time: "2m ago" },
                { actor: "system.canary", action: "Error check passed (0.01%)", time: "14m ago" },
              ].map((event, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b border-[#f3f4f6] pb-1.5 last:border-0 last:pb-0 text-[#374151]"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="size-1.5 rounded-full bg-[#111111]" />
                    <span className="font-semibold text-[#111111]">{event.actor}</span>
                    <span className="text-[11px] text-[#6b7280]">{event.action}</span>
                  </div>
                  <span className="text-[#898989] text-[10px] font-mono">{event.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Live Evaluation Footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[6px] border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-2 font-mono text-[11px] text-[#374151]">
          <div className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#10b981]" />
            <span>flint.evaluate(&quot;usr_4091&quot;, &quot;new_dashboard&quot;)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#10b981]">→ true</span>
            <span className="text-[#898989]">0.28ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
