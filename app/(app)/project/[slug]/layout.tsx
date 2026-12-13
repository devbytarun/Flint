import type { ReactNode } from "react";
import { notFound, redirect } from "next/navigation";

import { AppSidebarShell } from "@/components/app/app-sidebar-shell";
import { getCurrentUser } from "@/server/auth/current-user";
import { getProjectContext, listProjectsForUser } from "@/server/services/project-service";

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

  const [context, userProjects] = await Promise.all([
    getProjectContext(slug, user.id),
    listProjectsForUser(user.id),
  ]);
  if (!context) notFound();

  return (
    <AppSidebarShell
      title={context.project.name}
      user={user}
      projectContext={{
        slug,
        name: context.project.name,
        role: context.role,
      }}
      projects={userProjects.map((p) => ({ name: p.name, slug: p.slug }))}
    >
      {children}
    </AppSidebarShell>
  );
}
