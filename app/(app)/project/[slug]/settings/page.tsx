import { notFound, redirect } from "next/navigation";

import { ArchiveProjectForm } from "@/components/projects/archive-project-form";
import { ProjectAvatarPicker } from "@/components/projects/project-avatar-picker";
import { RenameProjectForm } from "@/components/projects/rename-project-form";
import { Card } from "@/components/ui/card";
import { getCurrentUser } from "@/server/auth/current-user";
import { getProjectContext } from "@/server/services/project-service";

export const metadata = { title: "Settings" };

export default async function ProjectSettingsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const context = await getProjectContext(slug, user.id);
  if (!context) notFound();

  return (
    <div className="max-w-2xl space-y-6">
      <div className="border-b border-[#DCE4EF] pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-[#091124]">Settings</h1>
        <p className="mt-1 text-[14px] text-[#475569]">
          Manage project identity and archival status.
        </p>
      </div>

      <Card>
        <h2 className="text-[16px] font-semibold text-[#091124]">Project image</h2>
        <p className="mt-1 text-[14px] text-[#475569]">
          Upload an icon or logo to identify this project across your workspace.
        </p>
        <div className="mt-4">
          <ProjectAvatarPicker
            slug={context.project.slug}
            name={context.project.name}
            disabled={!context.canManage}
          />
        </div>
      </Card>

      <Card>
        <h2 className="text-[16px] font-semibold text-[#091124]">General</h2>
        <p className="mt-1 text-[14px] text-[#475569]">Visible to all members of this project.</p>
        <div className="mt-5">
          <RenameProjectForm
            slug={context.project.slug}
            name={context.project.name}
            description={context.project.description}
            canManage={context.canManage}
          />
        </div>
      </Card>

      <Card className="border-[#E11D48]/30">
        <h2 className="text-[16px] font-semibold text-[#E11D48]">Danger zone</h2>
        <p className="mt-1 text-[14px] text-[#475569]">
          Archiving hides the project from members and disables its API keys. Audit logs remain preserved. Only owners can archive.
        </p>
        {context.canAdminister ? (
          <div className="mt-5">
            <ArchiveProjectForm slug={context.project.slug} />
          </div>
        ) : (
          <p className="mt-4 text-[14px] text-[#64748B]">
            Owner permission is required to archive this project.
          </p>
        )}
      </Card>
    </div>
  );
}
