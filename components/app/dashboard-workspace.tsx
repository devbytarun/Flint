"use client";

import Link from "next/link";
import { Plus } from "lucide-react";

import { ProjectAvatar } from "@/components/projects/project-avatar";

export interface DashboardProjectCard {
  id: string;
  name: string;
  slug: string;
  flagCount: number;
  environmentCount: number;
}

export interface DashboardFlagRow {
  id: string;
  key: string;
  name: string;
  projectName: string;
  projectSlug: string;
  productionEnabled: boolean;
  productionRolloutPercent: number;
}

export interface DashboardStats {
  totalProjects: number;
  totalFlags: number;
  totalEnvironments: number;
  recentActivityCount: number;
}

/**
 * Clean AzeOps-inspired Dashboard canvas used by both the live authenticated
 * workspace and the interactive landing page preview.
 */
export function DashboardWorkspace({
  stats,
  projects,
  flags,
  interactivePreview = false,
  onTogglePreviewFlag,
}: {
  stats: DashboardStats;
  projects: DashboardProjectCard[];
  flags: DashboardFlagRow[];
  interactivePreview?: boolean;
  onTogglePreviewFlag?: (flagId: string) => void;
}) {
  const servingProdCount = flags.filter((f) => f.productionEnabled).length;
  const avgRollout =
    flags.length > 0
      ? Math.round(
          flags.reduce(
            (sum, f) => sum + (f.productionEnabled ? f.productionRolloutPercent : 0),
            0,
          ) / flags.length,
        )
      : 0;

  return (
    <div className="space-y-7">
      {/* 1. Overview Section */}
      <section aria-label="Overview">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[15px] font-semibold text-[#0F172A]">Overview</h2>
        </div>

        {stats.totalProjects === 0 ? (
          <div className="mt-3 rounded-[12px] border border-[#E6E8ED] bg-[#F8FAFC] px-5 py-4">
            <p className="text-[14px] font-medium text-[#0F172A]">
              Create your first project to start managing flags
            </p>
            <p className="mt-1 text-[13.5px] text-[#475569]">
              Development, staging, and production environments are provisioned automatically for each project.
            </p>
          </div>
        ) : null}

        <dl className="mt-3 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-[12px] border border-[#E6E8ED] bg-white px-5 py-4">
            <dt className="text-[13.5px] font-medium text-[#475569]">Projects</dt>
            <dd className="mt-2 font-mono text-[26px] font-semibold leading-none tracking-[-0.02em] text-[#0F172A] tabular">
              {stats.totalProjects}
            </dd>
          </div>

          <div className="rounded-[12px] border border-[#E6E8ED] bg-white px-5 py-4">
            <dt className="text-[13.5px] font-medium text-[#475569]">Feature Flags</dt>
            <dd className="mt-2 font-mono text-[26px] font-semibold leading-none tracking-[-0.02em] text-[#0F172A] tabular">
              {stats.totalFlags}
            </dd>
          </div>

          <div className="rounded-[12px] border border-[#E6E8ED] bg-white px-5 py-4">
            <dt className="text-[13.5px] font-medium text-[#475569]">Environments</dt>
            <dd className="mt-2 font-mono text-[26px] font-semibold leading-none tracking-[-0.02em] text-[#0F172A] tabular">
              {stats.totalEnvironments}
            </dd>
          </div>

          <div className="rounded-[12px] border border-[#E6E8ED] bg-white px-5 py-4">
            <dt className="text-[13.5px] font-medium text-[#475569]">Recent Changes</dt>
            <dd className="mt-2 font-mono text-[26px] font-semibold leading-none tracking-[-0.02em] text-[#0F172A] tabular">
              {stats.recentActivityCount}
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Projects Row */}
      <section aria-label="Projects">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[15px] font-semibold text-[#0F172A]">Projects</h2>
          {!interactivePreview ? (
            <Link
              href="/projects"
              className="text-[13.5px] font-medium text-[#2388FF] hover:text-[#1447E6]"
            >
              View all
            </Link>
          ) : null}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {interactivePreview ? (
            <Link
              href="/register"
              className="flex h-[74px] items-center justify-center gap-2.5 rounded-[12px] border border-[#E6E8ED] bg-white px-5 text-[15px] font-medium text-[#0F172A] transition-colors hover:border-[#2388FF] hover:text-[#2388FF]"
            >
              <Plus className="size-4" aria-hidden="true" />
              <span>Create Project</span>
            </Link>
          ) : (
            <Link
              href="/projects/new"
              className="flex h-[74px] items-center justify-center gap-2.5 rounded-[12px] border border-[#E6E8ED] bg-white px-5 text-[15px] font-medium text-[#0F172A] transition-colors hover:border-[#2388FF] hover:text-[#2388FF]"
            >
              <Plus className="size-4" aria-hidden="true" />
              <span>Create Project</span>
            </Link>
          )}

          {projects.slice(0, 2).map((project, index) => {
            const inner = (
              <>
                <ProjectAvatar slug={project.slug} name={project.name} index={index} size="md" />
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold text-[#0F172A]">{project.name}</p>
                  <p className="mt-0.5 truncate text-[13.5px] text-[#64748B]">
                    {project.flagCount} flags · {project.environmentCount} environments
                  </p>
                </div>
              </>
            );

            if (interactivePreview) {
              return (
                <div
                  key={project.id}
                  className="flex h-[74px] items-center gap-3.5 rounded-[12px] border border-[#E6E8ED] bg-white px-4"
                >
                  {inner}
                </div>
              );
            }

            return (
              <Link
                key={project.id}
                href={`/project/${project.slug}`}
                className="flex h-[74px] items-center gap-3.5 rounded-[12px] border border-[#E6E8ED] bg-white px-4 transition-colors hover:border-[#CBD5E1]"
              >
                {inner}
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Useful 2-Column Split: Bordered Feature Flag Table + Rollout Coverage Chart */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left Table: Active Feature Flags */}
        <section className="lg:col-span-7" aria-label="Feature Flags">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-semibold text-[#0F172A]">Feature Flags</h2>
            <span className="text-[13.5px] text-[#64748B]">Production status</span>
          </div>

          <div className="mt-3 overflow-x-auto rounded-[12px] border border-[#E6E8ED] bg-white">
            {flags.length === 0 ? (
              <div className="px-5 py-10 text-center text-[14px] text-[#64748B]">
                No feature flags created yet. Open a project to add your first flag.
              </div>
            ) : (
              <table className="w-full min-w-[480px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-[#E6E8ED] bg-[#FAFAFB] text-[13px] font-medium text-[#475569]">
                    <th scope="col" className="border-r border-[#E6E8ED] px-4 py-3 font-medium">
                      Flag Key
                    </th>
                    <th scope="col" className="border-r border-[#E6E8ED] px-4 py-3 font-medium">
                      Project
                    </th>
                    <th scope="col" className="border-r border-[#E6E8ED] px-4 py-3 font-medium">
                      Rollout
                    </th>
                    <th scope="col" className="px-4 py-3 font-medium">
                      {interactivePreview ? "Toggle" : "Prod State"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E8ED]">
                  {flags.map((flag) => (
                    <tr key={flag.id} className="transition-colors hover:bg-[#FAFAFB]">
                      <td className="border-r border-[#E6E8ED] px-4 py-3.5 font-mono text-[13.5px] font-medium text-[#0F172A]">
                        {interactivePreview ? (
                          flag.key
                        ) : (
                          <Link
                            href={`/project/${flag.projectSlug}/flags/${flag.key}`}
                            className="text-[#1447E6] hover:underline"
                          >
                            {flag.key}
                          </Link>
                        )}
                      </td>
                      <td className="border-r border-[#E6E8ED] px-4 py-3.5 text-[14px] text-[#334155]">
                        {flag.projectName}
                      </td>
                      <td className="border-r border-[#E6E8ED] px-4 py-3.5 font-mono text-[13.5px] text-[#0F172A] tabular">
                        {flag.productionEnabled ? `${flag.productionRolloutPercent}%` : "0%"}
                      </td>
                      <td className="px-4 py-3.5">
                        {interactivePreview && onTogglePreviewFlag ? (
                          <button
                            type="button"
                            role="switch"
                            aria-checked={flag.productionEnabled}
                            aria-label={`Toggle ${flag.key}`}
                            onClick={() => onTogglePreviewFlag(flag.id)}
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
                        ) : (
                          <span className="inline-flex items-center gap-2 font-mono text-[13px] font-medium text-[#0F172A]">
                            <span
                              aria-hidden="true"
                              className={`size-2 rounded-full ${
                                flag.productionEnabled ? "bg-[#059669]" : "bg-[#94A3B8]"
                              }`}
                            />
                            {flag.productionEnabled ? "Serving" : "Off"}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        {/* Right Card: Rollout Coverage & Clean Area Graph */}
        <section className="lg:col-span-5" aria-label="Rollout Coverage">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-semibold text-[#0F172A]">Production Coverage</h2>
            <span className="font-mono text-[13px] text-[#475569] tabular">
              {servingProdCount} / {flags.length} active
            </span>
          </div>

          <div className="mt-3 rounded-[12px] border border-[#E6E8ED] bg-white p-5">
            <div className="flex items-baseline justify-between">
              <div>
                <p className="text-[13.5px] font-medium text-[#475569]">Average prod rollout</p>
                <p className="mt-1 font-mono text-[24px] font-semibold text-[#0F172A] tabular">
                  {avgRollout}%
                </p>
              </div>
              <span className="rounded-[6px] bg-[#EEF4FF] px-2.5 py-1 font-mono text-[12px] font-medium text-[#1447E6]">
                SHA-256 ring
              </span>
            </div>

            {/* Clean Apple-style Blue Area Chart */}
            <div className="mt-4">
              <svg
                viewBox="0 0 360 150"
                className="h-[150px] w-full overflow-visible"
                role="img"
                aria-label="Rollout allocation curve across stages"
              >
                <defs>
                  <linearGradient id="flintAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2388FF" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#2388FF" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Guide Hairlines + Y Labels */}
                {[
                  { y: 18, label: "100%" },
                  { y: 54, label: "75%" },
                  { y: 90, label: "50%" },
                  { y: 126, label: "25%" },
                ].map((tick) => (
                  <g key={tick.label}>
                    <line
                      x1="40"
                      y1={tick.y}
                      x2="352"
                      y2={tick.y}
                      stroke="#EDF2F7"
                      strokeWidth="1"
                    />
                    <text
                      x="32"
                      y={tick.y + 4}
                      textAnchor="end"
                      fill="#64748B"
                      fontSize="11"
                      fontFamily="var(--font-mono)"
                    >
                      {tick.label}
                    </text>
                  </g>
                ))}

                {/* Smooth Rollout Progression Area */}
                <path
                  d="M 44 126 L 96 118 L 148 92 L 200 84 L 252 54 L 304 42 L 348 24 L 348 134 L 44 134 Z"
                  fill="url(#flintAreaGrad)"
                />
                <path
                  d="M 44 126 L 96 118 L 148 92 L 200 84 L 252 54 L 304 42 L 348 24"
                  fill="none"
                  stroke="#2388FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
