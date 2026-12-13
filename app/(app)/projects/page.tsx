import { Boxes, Plus } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";

import { AppSidebarShell } from "@/components/app/app-sidebar-shell";
import { ProjectCard } from "@/components/projects/project-card";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { getCurrentUser } from "@/server/auth/current-user";
import { listProjectsForUser } from "@/server/services/project-service";

export const metadata = { title: "Projects · Flint" };

export default async function ProjectsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const projects = await listProjectsForUser(user.id);

  return (
    <AppSidebarShell
      title="Projects"
      user={user}
      projects={projects.map((p) => ({ name: p.name, slug: p.slug }))}
    >
      <div className="max-w-[1240px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E6E8ED] pb-5">
          <div>
            <p className="text-[14px] text-[#475569]">
              {projects.length === 0
                ? "Create your first project to organize flags and environments."
                : `${projects.length} active project${projects.length === 1 ? "" : "s"}`}
            </p>
          </div>
          <Link href="/projects/new">
            <Button variant="cobalt" size="md">
              <Plus className="size-4" aria-hidden="true" />
              <span>New project</span>
            </Button>
          </Link>
        </div>

        <div className="mt-6">
          {projects.length === 0 ? (
            <EmptyState
              icon={<Boxes aria-hidden="true" className="size-6" />}
              title="No projects yet"
              description="Projects isolate flags and environments per application. Development, staging, and production are provisioned automatically."
              action={
                <Link href="/projects/new">
                  <Button variant="cobalt" size="md">
                    Create your first project
                  </Button>
                </Link>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppSidebarShell>
  );
}
