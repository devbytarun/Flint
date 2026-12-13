"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Activity,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Flag,
  FolderKanban,
  Home,
  KeyRound,
  PanelLeft,
  RotateCw,
  ScrollText,
  Shield,
} from "lucide-react";

import { FlintIcon } from "@/components/brand/logo";
import {
  DashboardWorkspace,
  type DashboardFlagRow,
  type DashboardProjectCard,
} from "@/components/app/dashboard-workspace";
import { PublicHeader } from "@/components/public/public-header";

const PREVIEW_PROJECTS: DashboardProjectCard[] = [
  {
    id: "proj_1",
    name: "Acme Web Store",
    slug: "acme-web",
    flagCount: 8,
    environmentCount: 3,
  },
  {
    id: "proj_2",
    name: "Billing API Core",
    slug: "billing-api",
    flagCount: 4,
    environmentCount: 3,
  },
];

const INITIAL_PREVIEW_FLAGS: DashboardFlagRow[] = [
  {
    id: "flg_1",
    key: "new_checkout",
    name: "Redesigned 2-step checkout",
    projectName: "Acme Web Store",
    projectSlug: "acme-web",
    productionEnabled: true,
    productionRolloutPercent: 25,
  },
  {
    id: "flg_2",
    key: "usage_metering",
    name: "Metered invoice webhooks",
    projectName: "Billing API Core",
    projectSlug: "billing-api",
    productionEnabled: true,
    productionRolloutPercent: 50,
  },
  {
    id: "flg_3",
    key: "edge_cache_read",
    name: "Regional read-through cache",
    projectName: "Acme Web Store",
    projectSlug: "acme-web",
    productionEnabled: false,
    productionRolloutPercent: 0,
  },
  {
    id: "flg_4",
    key: "sso_saml_login",
    name: "Enterprise SAML identity",
    projectName: "Acme Web Store",
    projectSlug: "acme-web",
    productionEnabled: true,
    productionRolloutPercent: 100,
  },
];

type SidebarTab = "dashboard" | "flags" | "keys" | "audit";

export function HeroTopology() {
  const [previewFlags, setPreviewFlags] = useState(INITIAL_PREVIEW_FLAGS);
  const [activeTab, setActiveTab] = useState<SidebarTab>("dashboard");

  const togglePreviewFlag = (flagId: string) => {
    setPreviewFlags((prev) =>
      prev.map((flag) =>
        flag.id === flagId
          ? {
              ...flag,
              productionEnabled: !flag.productionEnabled,
              productionRolloutPercent: !flag.productionEnabled
                ? flag.productionRolloutPercent || 25
                : flag.productionRolloutPercent,
            }
          : flag,
      ),
    );
  };

  return (
    <section
      className="relative overflow-hidden border-b border-[#DCE4EF]"
      style={{
        background:
          "linear-gradient(180deg, #040B24 0%, #092170 26%, #154BE3 52%, #7AAEFF 74%, #E6F0FF 89%, #FFFFFF 100%)",
      }}
    >
      {/* Subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flint-blueprint-grid opacity-75"
        style={{
          maskImage:
            "radial-gradient(ellipse 90% 65% at 50% 45%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.2) 72%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 65% at 50% 45%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.2) 72%, transparent 100%)",
        }}
      />

      {/* Atmospheric Floating Navigation */}
      <PublicHeader user={null} variant="hero" />

      {/* Hero Headline & Actions (Compact top spacing so Dashboard sits above the fold!) */}
      <div className="relative z-20 mx-auto max-w-[1380px] px-5 pt-10 pb-8 text-center sm:px-8 sm:pt-14 sm:pb-10 lg:px-12">
        <h1 className="hero-rise mx-auto max-w-3xl text-balance text-[36px] font-[600] leading-[1.06] tracking-[-0.035em] text-white sm:text-[52px] lg:text-[60px]">
          Ship code dark. Control every release.
        </h1>

        <p className="hero-rise-delay-1 mx-auto mt-4 max-w-xl text-pretty text-[16px] leading-[1.6] text-[#E2ECFF] sm:text-[17.5px]">
          Toggle features per environment, ramp rollouts to deterministic user cohorts, and halt broken releases in one click without redeploying.
        </p>

        <div className="hero-rise-delay-2 mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/register"
            className="inline-flex h-11 items-center gap-2 rounded-[9px] bg-white px-6 text-[14px] font-semibold text-[#081235] shadow-[0_8px_24px_rgba(4,12,42,0.28)] transition-colors hover:bg-[#EAF1FF]"
          >
            <span>Start a project</span>
            <ArrowRight className="size-4 text-[#1447E6]" aria-hidden="true" />
          </Link>
          <Link
            href="/docs"
            className="inline-flex h-11 items-center rounded-[9px] border border-white/25 bg-[#081645]/45 px-6 text-[14px] font-medium text-white backdrop-blur-md transition-colors hover:border-white/40 hover:bg-[#081645]/65"
          >
            Read SDK docs
          </Link>
        </div>
      </div>

      {/* Live Interactive Flint Dashboard Pulled Directly Into the Hero (Half Above the Fold) */}
      <div
        id="platform"
        className="hero-rise-delay-3 scroll-mt-20 relative z-20 mx-auto max-w-[1260px] px-5 pb-14 sm:px-8 sm:pb-16"
      >
        <div className="overflow-hidden rounded-[16px] border border-white/80 bg-white shadow-[0_28px_72px_rgba(9,24,78,0.22)]">
          <div className="flex flex-col lg:flex-row">
            {/* Left Workspace Sidebar */}
            <aside className="w-full shrink-0 border-b border-[#E6E8ED] bg-[#F7F8FA] p-3 lg:w-[236px] lg:border-b-0 lg:border-r">
              <div className="flex h-11 items-center justify-between px-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-7 items-center justify-center rounded-[7px] bg-[#1B7EF2] text-white">
                    <FlintIcon className="size-4" iconClassName="fill-white" />
                  </span>
                  <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#0F172A]">
                    Flint
                  </span>
                </div>
                <PanelLeft className="size-4 text-[#64748B]" aria-hidden="true" />
              </div>

              <div className="mt-2 grid grid-cols-2 gap-1 sm:grid-cols-4 lg:grid-cols-1 lg:space-y-1">
                {(
                  [
                    { id: "dashboard", label: "Dashboard", icon: Home },
                    { id: "flags", label: "Feature Flags", icon: Flag },
                    { id: "keys", label: "API Keys", icon: KeyRound },
                    { id: "audit", label: "Audit Log", icon: ScrollText },
                  ] as const
                ).map((item) => {
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveTab(item.id)}
                      className={`flex items-center gap-2.5 rounded-[9px] px-3 py-2 text-left text-[14px] font-medium transition-colors ${
                        active
                          ? "bg-[#2388FF] text-white shadow-[0_2px_8px_rgba(35,136,255,0.22)]"
                          : "text-[#334155] hover:bg-[#ECEFF4] hover:text-[#0F172A]"
                      }`}
                    >
                      <item.icon
                        className={`size-4 shrink-0 ${active ? "text-white" : "text-[#475569]"}`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="my-3.5 hidden border-t border-[#E6E8ED] lg:block" />

              <div className="hidden space-y-1 text-[13.5px] text-[#475569] lg:block">
                <div className="flex items-center gap-2 rounded-[8px] px-2.5 py-1.5">
                  <ChevronRight className="size-3.5 text-[#64748B]" aria-hidden="true" />
                  <FolderKanban className="size-4 text-[#475569]" aria-hidden="true" />
                  <span>Workspace</span>
                </div>
                <div className="flex items-center gap-2 rounded-[8px] px-2.5 py-1.5">
                  <ChevronRight className="size-3.5 text-[#64748B]" aria-hidden="true" />
                  <BookOpen className="size-4 text-[#475569]" aria-hidden="true" />
                  <span>Developer Docs</span>
                </div>
                <div className="flex items-center gap-2 rounded-[8px] px-2.5 py-1.5">
                  <ChevronRight className="size-3.5 text-[#64748B]" aria-hidden="true" />
                  <Shield className="size-4 text-[#475569]" aria-hidden="true" />
                  <span>Security</span>
                </div>
                <div className="flex items-center gap-2 rounded-[8px] px-2.5 py-1.5">
                  <ChevronRight className="size-3.5 text-[#64748B]" aria-hidden="true" />
                  <Activity className="size-4 text-[#475569]" aria-hidden="true" />
                  <span>System Status</span>
                </div>
              </div>
            </aside>

            {/* Right Main Dashboard Frame */}
            <div className="min-w-0 flex-1 bg-white">
              <div className="flex h-14 items-center justify-between border-b border-[#E6E8ED] px-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <span className="text-[17px] font-semibold tracking-[-0.015em] text-[#0F172A]">
                    {activeTab === "dashboard"
                      ? "Dashboard"
                      : activeTab === "flags"
                        ? "Feature Flags"
                        : activeTab === "keys"
                          ? "API Keys"
                          : "Audit Log"}
                  </span>
                  <span className="inline-flex size-7 items-center justify-center rounded-full border border-[#E6E8ED] text-[#64748B]">
                    <RotateCw className="size-3.5" aria-hidden="true" />
                  </span>
                </div>
                <span className="font-mono text-[12.5px] text-[#475569]">
                  acme-web · production
                </span>
              </div>

              <div className="p-5 sm:p-7">
                {activeTab === "dashboard" ? (
                  <DashboardWorkspace
                    stats={{
                      totalProjects: 2,
                      totalFlags: 12,
                      totalEnvironments: 6,
                      recentActivityCount: 9,
                    }}
                    projects={PREVIEW_PROJECTS}
                    flags={previewFlags}
                    interactivePreview
                    onTogglePreviewFlag={togglePreviewFlag}
                  />
                ) : activeTab === "flags" ? (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-[16px] font-semibold text-[#0F172A]">
                        Production Flag Matrix
                      </h2>
                      <p className="mt-1 text-[14px] text-[#475569]">
                        Toggle any flag below to test immediate state updates.
                      </p>
                    </div>

                    <div className="overflow-x-auto rounded-[12px] border border-[#E6E8ED]">
                      <table className="w-full min-w-[520px] border-collapse text-left text-[14px]">
                        <thead>
                          <tr className="border-b border-[#E6E8ED] bg-[#FAFAFB] text-[13px] font-medium text-[#475569]">
                            <th className="border-r border-[#E6E8ED] px-4 py-3">Flag</th>
                            <th className="border-r border-[#E6E8ED] px-4 py-3">Project</th>
                            <th className="border-r border-[#E6E8ED] px-4 py-3">Rollout</th>
                            <th className="px-4 py-3">Production Switch</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E6E8ED]">
                          {previewFlags.map((flag) => (
                            <tr key={flag.id} className="hover:bg-[#FAFAFB]">
                              <td className="border-r border-[#E6E8ED] px-4 py-3.5">
                                <span className="block font-mono text-[13.5px] font-semibold text-[#1447E6]">
                                  {flag.key}
                                </span>
                                <span className="block text-[13.5px] text-[#475569]">
                                  {flag.name}
                                </span>
                              </td>
                              <td className="border-r border-[#E6E8ED] px-4 py-3.5 text-[#334155]">
                                {flag.projectName}
                              </td>
                              <td className="border-r border-[#E6E8ED] px-4 py-3.5 font-mono text-[13.5px] text-[#0F172A] tabular">
                                {flag.productionEnabled ? `${flag.productionRolloutPercent}%` : "0%"}
                              </td>
                              <td className="px-4 py-3.5">
                                <button
                                  type="button"
                                  role="switch"
                                  aria-checked={flag.productionEnabled}
                                  aria-label={`Toggle ${flag.key}`}
                                  onClick={() => togglePreviewFlag(flag.id)}
                                  className={`inline-flex h-6 w-11 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                                    flag.productionEnabled ? "bg-[#2388FF]" : "bg-[#CBD5E1]"
                                  }`}
                                >
                                  <span
                                    className={`size-5 rounded-full bg-white shadow-xs transition-transform ${
                                      flag.productionEnabled ? "translate-x-5" : "translate-x-0"
                                    }`}
                                  />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : activeTab === "keys" ? (
                  <div className="space-y-4">
                    <h2 className="text-[16px] font-semibold text-[#0F172A]">
                      Environment-Scoped API Keys
                    </h2>
                    <div className="overflow-x-auto rounded-[12px] border border-[#E6E8ED]">
                      <table className="w-full min-w-[480px] border-collapse text-left text-[14px]">
                        <thead>
                          <tr className="border-b border-[#E6E8ED] bg-[#FAFAFB] text-[13px] font-medium text-[#475569]">
                            <th className="border-r border-[#E6E8ED] px-4 py-3">Key Name</th>
                            <th className="border-r border-[#E6E8ED] px-4 py-3">Prefix</th>
                            <th className="border-r border-[#E6E8ED] px-4 py-3">Environment</th>
                            <th className="px-4 py-3">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E6E8ED]">
                          <tr>
                            <td className="border-r border-[#E6E8ED] px-4 py-3.5 font-medium">
                              web-edge-prod
                            </td>
                            <td className="border-r border-[#E6E8ED] px-4 py-3.5 font-mono text-[13px] text-[#475569]">
                              flint.prod.k8s9…
                            </td>
                            <td className="border-r border-[#E6E8ED] px-4 py-3.5">Production</td>
                            <td className="px-4 py-3.5 font-mono text-[13px] font-semibold text-[#059669]">
                              Active
                            </td>
                          </tr>
                          <tr>
                            <td className="border-r border-[#E6E8ED] px-4 py-3.5 font-medium">
                              staging-preview
                            </td>
                            <td className="border-r border-[#E6E8ED] px-4 py-3.5 font-mono text-[13px] text-[#475569]">
                              flint.stg.a41f…
                            </td>
                            <td className="border-r border-[#E6E8ED] px-4 py-3.5">Staging</td>
                            <td className="px-4 py-3.5 font-mono text-[13px] font-semibold text-[#059669]">
                              Active
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <h2 className="text-[16px] font-semibold text-[#0F172A]">
                      Append-Only Audit Log
                    </h2>
                    <div className="divide-y divide-[#E6E8ED] rounded-[12px] border border-[#E6E8ED]">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 text-[14px]">
                        <span>
                          <strong className="font-semibold">tarun@flint.dev</strong> updated{" "}
                          <code className="font-mono text-[13px] text-[#1447E6]">new_checkout</code>{" "}
                          rollout 10% → 25% in production
                        </span>
                        <span className="font-mono text-[13px] text-[#64748B]">2m ago</span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3.5 text-[14px]">
                        <span>
                          <strong className="font-semibold">alice@acme.dev</strong> created scoped key{" "}
                          <code className="font-mono text-[13px]">web-edge-prod</code>
                        </span>
                        <span className="font-mono text-[13px] text-[#64748B]">1h ago</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
