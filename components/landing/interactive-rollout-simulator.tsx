"use client";

import { motion } from "motion/react";
import React, { useState } from "react";
import { ShieldCheck, Users } from "lucide-react";

interface UserNode {
  id: string;
  name: string;
  bucket: number; // 0 to 99
  role: string;
}

const SIMULATED_USERS: UserNode[] = [
  { id: "usr_01", name: "alex@acme.com", bucket: 3, role: "pro" },
  { id: "usr_02", name: "sarah@meta.org", bucket: 8, role: "standard" },
  { id: "usr_03", name: "dev@stripe.io", bucket: 14, role: "enterprise" },
  { id: "usr_04", name: "elena@nord.net", bucket: 19, role: "pro" },
  { id: "usr_05", name: "marcus@hooli.xyz", bucket: 24, role: "standard" },
  { id: "usr_06", name: "chen@byte.com", bucket: 29, role: "pro" },
  { id: "usr_07", name: "olivia@linear.app", bucket: 34, role: "enterprise" },
  { id: "usr_08", name: "david@uber.internal", bucket: 41, role: "standard" },
  { id: "usr_09", name: "zack@figma.design", bucket: 47, role: "pro" },
  { id: "usr_10", name: "maya@vercel.sh", bucket: 52, role: "standard" },
  { id: "usr_11", name: "lucas@github.corp", bucket: 58, role: "pro" },
  { id: "usr_12", name: "sofia@openai.tech", bucket: 63, role: "enterprise" },
  { id: "usr_13", name: "noah@apple.com", bucket: 68, role: "standard" },
  { id: "usr_14", name: "emma@amazon.aws", bucket: 72, role: "pro" },
  { id: "usr_15", name: "liam@netflix.tv", bucket: 77, role: "standard" },
  { id: "usr_16", name: "ava@airbnb.inc", bucket: 81, role: "pro" },
  { id: "usr_17", name: "william@datadog.co", bucket: 86, role: "enterprise" },
  { id: "usr_18", name: "isabella@slack.io", bucket: 89, role: "standard" },
  { id: "usr_19", name: "mason@gitlab.org", bucket: 92, role: "pro" },
  { id: "usr_20", name: "mia@cloudflare.net", bucket: 94, role: "standard" },
  { id: "usr_21", name: "james@spotify.se", bucket: 96, role: "enterprise" },
  { id: "usr_22", name: "harper@hashi.com", bucket: 97, role: "pro" },
  { id: "usr_23", name: "ben@docker.io", bucket: 98, role: "standard" },
  { id: "usr_24", name: "zoe@supabase.co", bucket: 99, role: "enterprise" },
];

const PRESETS = [
  { percent: 0, label: "0% Dark" },
  { percent: 10, label: "10% Canary" },
  { percent: 25, label: "25% Quarter" },
  { percent: 50, label: "50% Staged" },
  { percent: 100, label: "100% Global" },
];

export function InteractiveRolloutSimulator() {
  const [percent, setPercent] = useState<number>(25);
  const [hoveredUser, setHoveredUser] = useState<UserNode | null>(null);

  const servedCount = SIMULATED_USERS.filter((u) => u.bucket < percent).length;

  return (
    <div className="rounded-[16px] border border-[#e5e7eb] bg-white p-6 sm:p-8 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-[#10b981]" />
          <span className="font-mono text-sm font-semibold text-[#111111]">new_checkout</span>
          <span className="rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-0.5 font-mono text-[11px] text-[#6b7280]">
            production
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#6b7280] font-mono">ACTIVE TARGET:</span>
          <span className="font-mono text-2xl font-bold text-[#111111] tabular">{percent}%</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[#f3f4f6] p-0.5 border border-[#e5e7eb]">
        <motion.div
          className="h-full rounded-full bg-[#111111]"
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        />
      </div>

      {/* Preset Buttons & Slider */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e7eb] pb-5">
        <div className="flex flex-wrap gap-1.5">
          {PRESETS.map((p) => (
            <button
              key={p.percent}
              type="button"
              onClick={() => setPercent(p.percent)}
              className={`rounded-[6px] px-2.5 py-1 text-xs font-semibold transition-all ${
                percent === p.percent
                  ? "bg-[#111111] text-white shadow-sm"
                  : "border border-[#e5e7eb] bg-[#f8f9fa] text-[#374151] hover:border-[#d1d5db] hover:bg-white"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Range Slider */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-[#6b7280]">Ramp:</span>
          <input
            type="range"
            min="0"
            max="100"
            value={percent}
            onChange={(e) => setPercent(Number(e.target.value))}
            className="h-1.5 w-28 cursor-pointer accent-[#111111] rounded-lg bg-[#e5e7eb]"
            aria-label="Rollout percentage dial"
          />
        </div>
      </div>

      {/* Deterministic User Bucketing Hash Grid */}
      <div className="mt-5 rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-4">
        <div className="flex items-center justify-between text-xs text-[#6b7280]">
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-[#111111] font-semibold">
            <Users className="size-3.5 text-[#111111]" />
            Deterministic SHA-256 Hash Ring ({servedCount} / {SIMULATED_USERS.length} served)
          </span>
          <span className="font-mono text-[11px] text-[#6b7280]">
            {hoveredUser ? `bucket #${hoveredUser.bucket} (${hoveredUser.name})` : "hover a user bucket"}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-6 sm:grid-cols-12 gap-1.5">
          {SIMULATED_USERS.map((user) => {
            const isServed = user.bucket < percent;
            return (
              <div
                key={user.id}
                onMouseEnter={() => setHoveredUser(user)}
                onMouseLeave={() => setHoveredUser(null)}
                className={`flex h-8 w-full cursor-pointer items-center justify-center rounded-[6px] font-mono text-[11px] font-medium border transition-colors ${
                  isServed
                    ? "border-[#111111] bg-[#111111] text-white font-bold shadow-xs"
                    : "border-[#e5e7eb] bg-white text-[#898989] hover:border-[#d1d5db]"
                }`}
                title={`${user.name} (bucket: ${user.bucket}) -> ${isServed ? "SERVED" : "HOLD"}`}
              >
                {user.bucket}
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Guarantees */}
      <div className="mt-4 flex items-center justify-between text-[13px] text-[#6b7280]">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="size-4 text-[#10b981]" />
          <span>Sticky bucketing: users never bounce backward when scaling percentages.</span>
        </span>
      </div>
    </div>
  );
}
