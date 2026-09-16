import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Code2,
  Flag,
  Plus,
  ScrollText,
} from "lucide-react";

import { AppHeader } from "@/components/app/app-header";
import { Button } from "@/components/ui/button";
import { relativeTime } from "@/lib/relative-time";
import type { WorkspaceOverview } from "@/server/services/project-service";

interface AuthenticatedHomeProps {
  user: { id: string; name: string; email: string };
  overview: WorkspaceOverview;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

function formatAuditAction(action: string): string {
  const map: Record<string, string> = {
    "project.created": "created project",
    "project.updated": "updated project settings",
    "project.archived": "archived project",
    "flag.created": "created flag",
    "flag.updated": "updated flag",
    "flag.deleted": "deleted flag",
    "flag_config.updated": "updated rollout configuration for",
    "api_key.created": "generated API key for",
    "api_key.revoked": "revoked API key in",
  };
  return map[action] ?? action.replace(".", " ");
}

export function AuthenticatedHome({ user, overview }: AuthenticatedHomeProps) {
  const firstName = user.name.split(" ")[0] || user.name;
  const greeting = getGreeting();

  return (
    <div className="min-h-svh bg-white text-[#111111] antialiased selection:bg-[#111111] selection:text-white">
      {/* Global Header */}
      <AppHeader user={user} />

      <main className="w-full px-6 py-8 lg:px-8">
        {/* Welcome Section */}
        <div className="border-b border-[#e5e7eb] pb-6 sm:pb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-[600] tracking-tight text-[#111111] sm:text-3xl">
                {greeting}, {firstName}
              </h1>
              <p className="mt-1 text-[14px] text-[#6b7280]">
                Here&apos;s what&apos;s happening across your Flint workspace.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link href="/projects/new">
                <Button size="sm" className="h-9 px-4">
                  <Plus className="size-3.5" />
                  <span>New project</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Workspace Summary Metric Cards (Real Data Only) */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4 sm:p-5">
              <span className="text-xs font-medium text-[#6b7280]">Projects</span>
              <div className="mt-2 font-mono text-2xl font-bold text-[#111111] tabular">
                {overview.totalProjects}
              </div>
            </div>

            <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4 sm:p-5">
              <span className="text-xs font-medium text-[#6b7280]">Feature flags</span>
              <div className="mt-2 font-mono text-2xl font-bold text-[#111111] tabular">
                {overview.totalFlags}
              </div>
            </div>

            <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4 sm:p-5">
              <span className="text-xs font-medium text-[#6b7280]">Environments</span>
              <div className="mt-2 font-mono text-2xl font-bold text-[#111111] tabular">
                {overview.totalEnvironments}
              </div>
            </div>

            <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4 sm:p-5">
              <span className="text-xs font-medium text-[#6b7280]">Recent changes</span>
              <div className="mt-2 font-mono text-2xl font-bold text-[#111111] tabular">
                {overview.recentActivityCount}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid (Projects + Sidebar) */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Projects Column (8 cols) */}
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-[600] text-[#111111]">Projects</h2>
                <span className="rounded-full bg-[#f3f4f6] px-2.5 py-0.5 font-mono text-xs font-medium text-[#6b7280]">
                  {overview.totalProjects}
                </span>
              </div>
              <Link
                href="/projects"
                className="text-[13px] font-medium text-[#6b7280] hover:text-[#111111] transition-colors"
              >
                View all
              </Link>
            </div>

            {overview.projects.length === 0 ? (
              /* Purposeful Onboarding Empty State */
              <div className="mt-4 rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-8 text-center sm:p-10">
                <div className="mx-auto flex size-12 items-center justify-center rounded-[10px] border border-[#e5e7eb] bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                  <Boxes className="size-6" />
                </div>
                <h3 className="mt-4 text-base font-[600] text-[#111111]">No projects yet</h3>
                <p className="mx-auto mt-1.5 max-w-sm text-[13px] leading-relaxed text-[#6b7280]">
                  Create your first Flint project to start managing feature flags, targeting rules, and canary rollouts.
                </p>

                <div className="mt-5">
                  <Link href="/projects/new">
                    <Button size="sm">Create project</Button>
                  </Link>
                </div>

                {/* 4-Step Roadmap */}
                <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#e5e7eb] pt-6 sm:grid-cols-4 text-left">
                  <div className="rounded-[8px] border border-[#e5e7eb] bg-white p-3">
                    <span className="font-mono text-[11px] font-bold text-[#3b82f6]">01</span>
                    <p className="mt-1 text-xs font-semibold text-[#111111]">Create project</p>
                    <p className="text-[11px] text-[#6b7280]">Define your workspace</p>
                  </div>
                  <div className="rounded-[8px] border border-[#e5e7eb] bg-white p-3">
                    <span className="font-mono text-[11px] font-bold text-[#3b82f6]">02</span>
                    <p className="mt-1 text-xs font-semibold text-[#111111]">Environments</p>
                    <p className="text-[11px] text-[#6b7280]">Prod &amp; staging provisioned</p>
                  </div>
                  <div className="rounded-[8px] border border-[#e5e7eb] bg-white p-3">
                    <span className="font-mono text-[11px] font-bold text-[#3b82f6]">03</span>
                    <p className="mt-1 text-xs font-semibold text-[#111111]">Create flag</p>
                    <p className="text-[11px] text-[#6b7280]">Ship dark safely</p>
                  </div>
                  <div className="rounded-[8px] border border-[#e5e7eb] bg-white p-3">
                    <span className="font-mono text-[11px] font-bold text-[#3b82f6]">04</span>
                    <p className="mt-1 text-xs font-semibold text-[#111111]">Start rollout</p>
                    <p className="text-[11px] text-[#6b7280]">Ramp 0% to 100%</p>
                  </div>
                </div>
              </div>
            ) : (
              /* Project Cards List */
              <div className="mt-4 space-y-3">
                {overview.projects.map((project) => (
                  <div
                    key={project.id}
                    className="flex flex-col justify-between gap-4 rounded-[12px] border border-[#e5e7eb] bg-white p-5 transition-shadow hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)] sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <Link
                          href={`/project/${project.slug}`}
                          className="text-[16px] font-[600] text-[#111111] hover:underline"
                        >
                          {project.name}
                        </Link>
                        <span className="font-mono text-xs text-[#6b7280]">
                          /{project.slug}
                        </span>
                        <span
                          className="font-mono text-[10px] font-semibold uppercase rounded-[4px] border border-[#e5e7eb] bg-[#f8f9fa] px-2 py-0.5 text-[#374151]"
                          title={`Role: ${project.role}`}
                        >
                          {project.role}
                        </span>
                      </div>

                      <p className="mt-1 text-[13px] text-[#6b7280] line-clamp-1">
                        {project.description || "No description provided."}
                      </p>

                      <div className="mt-3 flex items-center gap-4 text-xs font-mono text-[#6b7280]">
                        <span className="flex items-center gap-1.5">
                          <Flag className="size-3.5 text-[#111111]" />
                          <span>{project.flagCount} flags</span>
                        </span>
                        <span>·</span>
                        <span>{project.environmentCount} environments</span>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <Link href={`/project/${project.slug}`}>
                        <Button variant="secondary" size="sm" className="w-full sm:w-auto">
                          Open project
                          <ArrowRight className="ml-1 size-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions & Recent Activity Column (4 cols) */}
          <div className="space-y-6 lg:col-span-4">
            {/* Quick Actions */}
            <div className="rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-5">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
                Quick Actions
              </h3>
              <div className="mt-3 space-y-1.5">
                <Link
                  href="/projects/new"
                  className="flex items-center justify-between rounded-[6px] bg-white p-2.5 text-[13px] font-medium text-[#111111] border border-[#e5e7eb] hover:bg-[#f8f9fa] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Plus className="size-3.5 text-[#111111]" />
                    <span>Create new project</span>
                  </span>
                  <ChevronRight className="size-3 text-[#898989]" />
                </Link>

                <Link
                  href="/docs"
                  className="flex items-center justify-between rounded-[6px] bg-white p-2.5 text-[13px] font-medium text-[#111111] border border-[#e5e7eb] hover:bg-[#f8f9fa] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen className="size-3.5 text-[#111111]" />
                    <span>Documentation &amp; SDK</span>
                  </span>
                  <ChevronRight className="size-3 text-[#898989]" />
                </Link>

                <Link
                  href="/docs#api"
                  className="flex items-center justify-between rounded-[6px] bg-white p-2.5 text-[13px] font-medium text-[#111111] border border-[#e5e7eb] hover:bg-[#f8f9fa] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Code2 className="size-3.5 text-[#111111]" />
                    <span>REST API Reference</span>
                  </span>
                  <ChevronRight className="size-3 text-[#898989]" />
                </Link>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="rounded-[12px] border border-[#e5e7eb] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              <div className="flex items-center justify-between border-b border-[#f3f4f6] pb-3">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
                  Recent Activity
                </h3>
                <ScrollText className="size-3.5 text-[#898989]" />
              </div>

              {overview.recentActivity.length === 0 ? (
                <p className="mt-4 text-center text-xs text-[#898989]">
                  No recent activity recorded yet.
                </p>
              ) : (
                <ul className="mt-3 space-y-3 text-[13px]">
                  {overview.recentActivity.map((log) => (
                    <li key={log.id} className="border-b border-[#f3f4f6] pb-3 last:border-0 last:pb-0">
                      <p className="text-[13px] leading-snug text-[#374151]">
                        <span className="font-medium text-[#111111]">
                          {log.actorEmail ? log.actorEmail.split("@")[0] : "system"}
                        </span>{" "}
                        <span className="text-[#6b7280]">{formatAuditAction(log.action)}</span>{" "}
                        {log.resourceLabel ? (
                          <span className="font-mono text-xs font-medium text-[#111111]">
                            {log.resourceLabel}
                          </span>
                        ) : null}
                      </p>

                      <div className="mt-1 flex items-center justify-between text-[11px] text-[#898989]">
                        <Link
                          href={`/project/${log.projectSlug}`}
                          className="hover:text-[#111111] hover:underline"
                        >
                          {log.projectName}
                        </Link>
                        <span>{relativeTime(log.createdAt)}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
