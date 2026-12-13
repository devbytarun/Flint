import Link from "next/link";
import { redirect } from "next/navigation";

import { AppSidebarShell } from "@/components/app/app-sidebar-shell";
import { CreateProjectForm } from "@/components/projects/create-project-form";
import { Card } from "@/components/ui/card";
import { getCurrentUser } from "@/server/auth/current-user";
import { listProjectsForUser } from "@/server/services/project-service";

export const metadata = { title: "New project · Flint" };

export default async function NewProjectPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const projects = await listProjectsForUser(user.id);

  return (
    <AppSidebarShell
      title="New Project"
      user={user}
      projects={projects.map((p) => ({ name: p.name, slug: p.slug }))}
    >
      <div className="mx-auto max-w-md py-6">
        <Card>
          <h2 className="text-[18px] font-semibold tracking-tight text-[#0F172A]">
            Create a project
          </h2>
          <p className="mt-1.5 text-[14px] leading-relaxed text-[#475569]">
            A project groups your flags, environments, and API keys. Development, Staging, and Production are provisioned automatically.
          </p>
          <div className="mt-6">
            <CreateProjectForm />
          </div>
        </Card>
        <p className="mt-4 text-center text-[14px] text-[#475569]">
          <Link href="/projects" className="font-medium hover:text-[#0F172A]">
            ← Back to projects
          </Link>
        </p>
      </div>
    </AppSidebarShell>
  );
}
