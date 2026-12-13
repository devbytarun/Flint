"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  BookOpen,
  ChevronRight,
  Flag,
  FolderKanban,
  Home,
  KeyRound,
  Menu,
  PanelLeft,
  Plus,
  RotateCw,
  ScrollText,
  Search,
  Settings,
  Shield,
  X,
} from "lucide-react";

import { FlintIcon } from "@/components/brand/logo";
import { UserMenu } from "@/components/app/user-menu";
import { ProjectAvatar } from "@/components/projects/project-avatar";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export interface SidebarProjectLink {
  name: string;
  slug: string;
}

interface NavItem {
  label: string;
  href: string;
  icon: typeof Home;
  active: boolean;
}

interface AppSidebarShellProps {
  title: string;
  user: { name: string; email: string };
  projectContext?: {
    slug: string;
    name: string;
    role: string;
  };
  projects?: SidebarProjectLink[];
  children: ReactNode;
}

export function AppSidebarShell({
  title,
  user,
  projectContext,
  projects = [],
  children,
}: AppSidebarShellProps) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(true);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCmdOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const quickResults = useMemo(() => {
    const baseItems: Array<{ label: string; hint: string; href: string }> = [
      { label: "Dashboard", hint: "Workspace home", href: "/" },
      { label: "Projects", hint: "All projects", href: "/projects" },
      { label: "Create Project", hint: "Provision new environments", href: "/projects/new" },
      { label: "Documentation", hint: "SDK & API reference", href: "/docs" },
      { label: "Security", hint: "Architecture & keys", href: "/security" },
      ...projects.map((p) => ({
        label: p.name,
        hint: `/${p.slug}`,
        href: `/project/${p.slug}`,
      })),
    ];

    if (projectContext) {
      baseItems.unshift(
        {
          label: `${projectContext.name} · Feature Flags`,
          hint: "Manage toggles & rules",
          href: `/project/${projectContext.slug}/flags`,
        },
        {
          label: `${projectContext.name} · API Keys`,
          hint: "Environment-scoped tokens",
          href: `/project/${projectContext.slug}/keys`,
        },
        {
          label: `${projectContext.name} · Audit Log`,
          hint: "Change history",
          href: `/project/${projectContext.slug}/audit`,
        },
      );
    }

    const q = cmdQuery.trim().toLowerCase();
    if (!q) return baseItems;
    return baseItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q),
    );
  }, [cmdQuery, projectContext, projects]);

  const primaryItems: NavItem[] = projectContext
    ? [
        {
          label: "Dashboard",
          href: "/",
          icon: Home,
          active: false,
        },
        {
          label: "Overview",
          href: `/project/${projectContext.slug}`,
          icon: FolderKanban,
          active: pathname === `/project/${projectContext.slug}`,
        },
        {
          label: "Feature Flags",
          href: `/project/${projectContext.slug}/flags`,
          icon: Flag,
          active: pathname.startsWith(`/project/${projectContext.slug}/flags`),
        },
        {
          label: "API Keys",
          href: `/project/${projectContext.slug}/keys`,
          icon: KeyRound,
          active: pathname.startsWith(`/project/${projectContext.slug}/keys`),
        },
        {
          label: "Audit Log",
          href: `/project/${projectContext.slug}/audit`,
          icon: ScrollText,
          active: pathname.startsWith(`/project/${projectContext.slug}/audit`),
        },
        {
          label: "Settings",
          href: `/project/${projectContext.slug}/settings`,
          icon: Settings,
          active: pathname.startsWith(`/project/${projectContext.slug}/settings`),
        },
      ]
    : [
        {
          label: "Dashboard",
          href: "/",
          icon: Home,
          active: pathname === "/",
        },
        {
          label: "Projects",
          href: "/projects",
          icon: FolderKanban,
          active: pathname.startsWith("/projects"),
        },
        {
          label: "Documentation",
          href: "/docs",
          icon: BookOpen,
          active: pathname.startsWith("/docs"),
        },
        {
          label: "Security",
          href: "/security",
          icon: Shield,
          active: pathname.startsWith("/security"),
        },
        {
          label: "Status",
          href: "/status",
          icon: Activity,
          active: pathname.startsWith("/status"),
        },
      ];

  const renderSidebarBody = (isMobile: boolean) => (
    <div className="flex h-full flex-col bg-[#F7F8FA]">
      <div className="flex h-14 items-center justify-between px-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 overflow-hidden"
          onClick={() => isMobile && setMobileOpen(false)}
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#1B7EF2] text-white shadow-[0_2px_6px_rgba(27,126,242,0.28)]">
            <FlintIcon className="size-4.5" iconClassName="fill-white" />
          </span>
          {!collapsed || isMobile ? (
            <span className="text-[16px] font-semibold tracking-[-0.02em] text-[#0F172A]">
              Flint
            </span>
          ) : null}
        </Link>

        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close sidebar"
            className="rounded-[7px] p-1.5 text-[#64748B] hover:bg-[#ECEFF4] hover:text-[#0F172A]"
          >
            <X className="size-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-[7px] p-1.5 text-[#64748B] transition-colors hover:bg-[#ECEFF4] hover:text-[#0F172A] lg:inline-flex"
          >
            <PanelLeft className="size-4" />
          </button>
        )}
      </div>

      {projectContext && (!collapsed || isMobile) ? (
        <div className="mx-3 mb-2 flex items-center gap-2.5 rounded-[10px] border border-[#E6E8ED] bg-white px-3 py-2.5">
          <ProjectAvatar slug={projectContext.slug} name={projectContext.name} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[13.5px] font-semibold text-[#0F172A]">
                {projectContext.name}
              </span>
              <span className="rounded-[5px] bg-[#EEF4FF] px-1.5 py-0.5 font-mono text-[12px] font-medium capitalize text-[#1447E6]">
                {projectContext.role}
              </span>
            </div>
            <span className="block truncate font-mono text-[12px] text-[#64748B]">
              /{projectContext.slug}
            </span>
          </div>
        </div>
      ) : null}

      <nav aria-label="Workspace Navigation" className="flex-1 overflow-y-auto px-3 pt-2">
        <ul className="space-y-1">
          {primaryItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => isMobile && setMobileOpen(false)}
                aria-current={item.active ? "page" : undefined}
                title={collapsed && !isMobile ? item.label : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-[14px] font-medium transition-colors",
                  item.active
                    ? "bg-[#2388FF] text-white shadow-[0_2px_8px_rgba(35,136,255,0.24)]"
                    : "text-[#334155] hover:bg-[#ECEFF4] hover:text-[#0F172A]",
                  collapsed && !isMobile && "justify-center px-2",
                )}
              >
                <item.icon
                  aria-hidden="true"
                  className={cn(
                    "size-[18px] shrink-0",
                    item.active ? "text-white" : "text-[#475569]",
                  )}
                />
                {!collapsed || isMobile ? <span className="truncate">{item.label}</span> : null}
              </Link>
            </li>
          ))}
        </ul>

        <div className="my-4 border-t border-[#E6E8ED]" />

        {!collapsed || isMobile ? (
          <div className="space-y-1">
            {projects.length > 0 ? (
              <div>
                <button
                  type="button"
                  onClick={() => setProjectsOpen((v) => !v)}
                  aria-expanded={projectsOpen}
                  className="flex w-full items-center gap-2 rounded-[8px] px-2.5 py-2 text-[14px] font-medium text-[#334155] hover:bg-[#ECEFF4] hover:text-[#0F172A]"
                >
                  <ChevronRight
                    className={cn(
                      "size-3.5 text-[#64748B] transition-transform",
                      projectsOpen && "rotate-90",
                    )}
                    aria-hidden="true"
                  />
                  <FolderKanban className="size-4 text-[#475569]" aria-hidden="true" />
                  <span>Workspace</span>
                </button>
                {projectsOpen ? (
                  <ul className="mt-1 space-y-0.5 pl-7">
                    {projects.slice(0, 5).map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/project/${p.slug}`}
                          onClick={() => isMobile && setMobileOpen(false)}
                          className="block truncate rounded-[7px] px-2.5 py-1.5 text-[13.5px] text-[#475569] hover:bg-[#ECEFF4] hover:text-[#0F172A]"
                        >
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}

            <div>
              <button
                type="button"
                onClick={() => setResourcesOpen((v) => !v)}
                aria-expanded={resourcesOpen}
                className="flex w-full items-center gap-2 rounded-[8px] px-2.5 py-2 text-[14px] font-medium text-[#334155] hover:bg-[#ECEFF4] hover:text-[#0F172A]"
              >
                <ChevronRight
                  className={cn(
                    "size-3.5 text-[#64748B] transition-transform",
                    resourcesOpen && "rotate-90",
                  )}
                  aria-hidden="true"
                />
                <BookOpen className="size-4 text-[#475569]" aria-hidden="true" />
                <span>Developer Docs</span>
              </button>
              {resourcesOpen ? (
                <ul className="mt-1 space-y-0.5 pl-7">
                  <li>
                    <Link
                      href="/docs#sdk"
                      onClick={() => isMobile && setMobileOpen(false)}
                      className="block rounded-[7px] px-2.5 py-1.5 text-[13.5px] text-[#475569] hover:bg-[#ECEFF4] hover:text-[#0F172A]"
                    >
                      TypeScript SDK
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/docs#api"
                      onClick={() => isMobile && setMobileOpen(false)}
                      className="block rounded-[7px] px-2.5 py-1.5 text-[13.5px] text-[#475569] hover:bg-[#ECEFF4] hover:text-[#0F172A]"
                    >
                      REST API Reference
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/changelog"
                      onClick={() => isMobile && setMobileOpen(false)}
                      className="block rounded-[7px] px-2.5 py-1.5 text-[13.5px] text-[#475569] hover:bg-[#ECEFF4] hover:text-[#0F172A]"
                    >
                      Changelog
                    </Link>
                  </li>
                </ul>
              ) : null}
            </div>
          </div>
        ) : null}
      </nav>
    </div>
  );

  return (
    <div className="flex min-h-svh w-full bg-white text-[#0F172A]">
      <aside
        className={cn(
          "hidden shrink-0 border-r border-[#E6E8ED] bg-[#F7F8FA] transition-[width] duration-200 lg:block",
          collapsed ? "w-[72px]" : "w-[244px]",
        )}
      >
        <div className="sticky top-0 h-screen">{renderSidebarBody(false)}</div>
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#091124]/25 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 h-full w-[264px] border-r border-[#E6E8ED] bg-[#F7F8FA] shadow-xl">
            {renderSidebarBody(true)}
          </aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col bg-white">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E6E8ED] bg-white/95 px-5 backdrop-blur-md sm:px-7">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex size-8 items-center justify-center rounded-[8px] border border-[#E6E8ED] text-[#334155] lg:hidden"
            >
              <Menu className="size-4" />
            </button>
            <h1 className="text-[18px] font-semibold tracking-[-0.015em] text-[#0F172A]">
              {title}
            </h1>
            <button
              type="button"
              onClick={() => router.refresh()}
              aria-label="Refresh workspace"
              title="Refresh"
              className="hidden size-7 items-center justify-center rounded-full border border-[#E6E8ED] bg-white text-[#475569] shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] sm:inline-flex"
            >
              <RotateCw className="size-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="hidden items-center gap-2 rounded-[8px] border border-[#E6E8ED] bg-[#F7F8FA] px-3 py-1.5 text-[13px] text-[#475569] transition-colors hover:border-[#CBD5E1] hover:text-[#0F172A] sm:inline-flex"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span>Quick jump…</span>
              <kbd className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#64748B] ring-1 ring-[#E2E8F0]">
                ⌘K
              </kbd>
            </button>
            <Link
              href="/projects/new"
              className="hidden items-center gap-1.5 rounded-[8px] bg-[#2388FF] px-3 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1447E6] md:inline-flex"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              <span>New project</span>
            </Link>
            <UserMenu name={user.name} email={user.email} />
          </div>
        </header>

        <main id="main-content" className="min-w-0 flex-1 px-5 py-6 sm:px-8">
          {children}
        </main>
      </div>

      {/* Cmd-K Quick Navigation Palette */}
      <Dialog open={cmdOpen} onOpenChange={setCmdOpen}>
        <DialogContent
          title="Quick jump"
          description="Navigate projects, feature flags, or documentation."
          width={480}
        >
          <div className="space-y-3">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#64748B]"
              />
              <input
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder="Type a project, route, or command…"
                className="h-10 w-full rounded-[8px] border border-[#DCE4EF] bg-[#F8FAFC] pl-9 pr-3 text-[14px] text-[#091124] placeholder:text-[#64748B] focus:border-[#2388FF] focus:bg-white focus:outline-none"
              />
            </div>

            <ul className="max-h-64 divide-y divide-[#EDF2F7] overflow-y-auto rounded-[10px] border border-[#E6E8ED]">
              {quickResults.length === 0 ? (
                <li className="px-4 py-6 text-center text-[14px] text-[#64748B]">
                  No matching destinations.
                </li>
              ) : (
                quickResults.map((item) => (
                  <li key={item.href + item.label}>
                    <button
                      type="button"
                      onClick={() => {
                        setCmdOpen(false);
                        setCmdQuery("");
                        router.push(item.href);
                      }}
                      className="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-[#F7F8FA]"
                    >
                      <span className="text-[14px] font-medium text-[#091124]">{item.label}</span>
                      <span className="font-mono text-[12px] text-[#64748B]">{item.hint}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
