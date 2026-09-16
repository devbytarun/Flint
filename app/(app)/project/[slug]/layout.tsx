import type { ReactNode } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ChevronRight, Folder } from "lucide-react";

import { ProjectNav } from "@/components/navigation/project-nav";
import { getCurrentUser } from "@/server/auth/current-user";
import { getProjectContext } from "@/server/services/project-service";

/**
 * Authenticated workspace shell for a specific project.
 * Renders the project context bar and sidebar navigation under the global app header.
 */
export default async function ProjectLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const context = await getProjectContext(slug, user.id);
  if (!context) notFound();

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col">
      {/* Project Context Bar */}
      <div className="border-b border-[#e5e7eb] bg-[#f8f9fa]">
        <div className="flex h-12 w-full items-center justify-between px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs">
            <Link
              href="/projects"
              className="flex items-center gap-1.5 font-medium text-[#6b7280] hover:text-[#111111] transition-colors"
            >
              <Folder className="size-3.5" />
              <span>Projects</span>
            </Link>
            <ChevronRight className="size-3 text-[#9ca3af]" />
            <div className="flex items-center gap-1.5">
              <span className="text-[13px] font-semibold text-[#111111]">
                {context.project.name}
              </span>
              <span className="font-mono text-[11px] text-[#6b7280]">
                /{context.project.slug}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span
              className="rounded-[4px] border border-[#e5e7eb] bg-white px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#374151]"
              title={`Your role in this project is ${context.role}`}
            >
              {context.role}
            </span>
          </div>
        </div>
      </div>

      {/* Main Workspace Layout (Sidebar + Content) */}
      <div className="flex w-full flex-1 flex-col lg:flex-row">
        <ProjectNav slug={slug} />
        <main className="min-w-0 flex-1 px-6 py-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
