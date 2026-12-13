import { AppSidebarShell } from "@/components/app/app-sidebar-shell";
import { DashboardWorkspace } from "@/components/app/dashboard-workspace";
import type { WorkspaceOverview } from "@/server/services/project-service";

interface AuthenticatedHomeProps {
  user: { id: string; name: string; email: string };
  overview: WorkspaceOverview;
}

export function AuthenticatedHome({ user, overview }: AuthenticatedHomeProps) {
  return (
    <AppSidebarShell
      title="Dashboard"
      user={user}
      projects={overview.projects.map((p) => ({ name: p.name, slug: p.slug }))}
    >
      <DashboardWorkspace
        stats={{
          totalProjects: overview.totalProjects,
          totalFlags: overview.totalFlags,
          totalEnvironments: overview.totalEnvironments,
          recentActivityCount: overview.recentActivityCount,
        }}
        projects={overview.projects.map((p) => ({
          id: p.id,
          name: p.name,
          slug: p.slug,
          flagCount: p.flagCount,
          environmentCount: p.environmentCount,
        }))}
        flags={overview.recentFlags.map((f) => ({
          id: f.id,
          key: f.key,
          name: f.name,
          projectName: f.projectName,
          projectSlug: f.projectSlug,
          productionEnabled: f.productionEnabled,
          productionRolloutPercent: f.productionRolloutPercent,
        }))}
      />
    </AppSidebarShell>
  );
}
