import Link from "next/link";

import type { ProjectSummary } from "@/server/services/project-service";
import { Badge } from "@/components/ui/badge";
import { ProjectAvatar } from "@/components/projects/project-avatar";

export function ProjectCard({ project, index = 0 }: { project: ProjectSummary; index?: number }) {
  return (
    <Link
      href={`/project/${project.slug}`}
      className="group flex flex-col rounded-[12px] border border-[#E6E8ED] bg-white p-5 transition-colors hover:border-[#2388FF] hover:bg-[#FAFAFB]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <ProjectAvatar slug={project.slug} name={project.name} index={index} size="md" />
          <div className="min-w-0">
            <h3 className="truncate text-[16px] font-semibold tracking-tight text-[#0F172A] group-hover:text-[#1447E6]">
              {project.name}
            </h3>
            <p className="truncate font-mono text-[13px] text-[#64748B]">/{project.slug}</p>
          </div>
        </div>
        <Badge className="shrink-0">{project.role}</Badge>
      </div>
      <p className="mt-3 line-clamp-2 min-h-11 text-[14px] leading-relaxed text-[#475569]">
        {project.description || "No description provided."}
      </p>
    </Link>
  );
}
