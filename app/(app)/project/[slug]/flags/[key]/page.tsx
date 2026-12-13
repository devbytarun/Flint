import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { FlagConfigEditor as ConfigEditor } from "@/components/flags/config-editor";
import { Playground } from "@/components/flags/playground";
import { DeleteFlagForm } from "@/components/flags/delete-flag-form";
import { RenameFlagForm } from "@/components/flags/rename-flag-form";
import { Card } from "@/components/ui/card";
import type { TargetingRule } from "@/lib/evaluation";
import { getCurrentUser } from "@/server/auth/current-user";
import { getProjectContext } from "@/server/services/project-service";
import { getFlagForProject } from "@/server/services/flag-service";

export const metadata = { title: "Flag" };

export default async function FlagDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; key: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const [{ slug, key }, query] = await Promise.all([params, searchParams]);
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const context = await getProjectContext(slug, user.id);
  if (!context) notFound();

  const found = await getFlagForProject(context.project.id, key);
  if (!found) notFound();

  const editorEnvironments = found.configs.map((config) => ({
    id: config.id,
    key: config.environmentKey,
    name: config.environmentKey.charAt(0).toUpperCase() + config.environmentKey.slice(1),
    protected: config.environmentProtected,
    enabled: config.enabled,
  }));

  const initialConfigs: Record<
    string,
    {
      enabled: boolean;
      rolloutPercentage: number;
      rules: Array<{
        attribute: string;
        operator: TargetingRule["operator"];
        values: string[];
        serve: boolean;
      }>;
    }
  > = {};

  for (const config of found.configs) {
    initialConfigs[config.id] = {
      enabled: config.enabled,
      rolloutPercentage: config.rolloutPercentage,
      rules: (config.rules as TargetingRule[]) ?? [],
    };
  }

  return (
    <div className="max-w-7xl space-y-6">
      <div className="border-b border-[#DCE4EF] pb-5">
        <Link
          href={`/project/${slug}/flags`}
          className="mb-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-[#475569] transition-colors hover:text-[#091124]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Back to flags</span>
        </Link>
        <div className="flex flex-wrap items-baseline gap-3">
          <h1 className="font-mono text-2xl font-semibold tracking-tight text-[#1447E6]">
            {found.flag.key}
          </h1>
          <span className="text-[16px] font-medium text-[#091124]">{found.flag.name}</span>
        </div>
        <p className="mt-1 text-[14px] text-[#475569]">
          {found.flag.description || "No description provided."}
        </p>
      </div>

      {/* macOS-style Split Inspector Layout */}
      <div className="grid items-start gap-6 xl:grid-cols-12">
        {/* Left Primary Pane: Environment Config & Targeting Rules */}
        <div className="min-w-0 xl:col-span-7">
          <ConfigEditor
            slug={slug}
            flagKey={key}
            environments={editorEnvironments}
            initialConfigs={initialConfigs}
          />
        </div>

        {/* Right Sticky Inspector Pane: Live Evaluation Playground + Details + Danger */}
        <aside className="space-y-5 xl:sticky xl:top-20 xl:col-span-5">
          <Playground
            slug={slug}
            flagKey={key}
            environments={found.configs.map((config) => ({
              id: config.id,
              key: config.environmentKey,
              name: config.environmentKey.charAt(0).toUpperCase() + config.environmentKey.slice(1),
            }))}
          />

          <Card>
            <h3 className="text-[16px] font-semibold text-[#091124]">Flag details</h3>
            <p className="mt-1 text-[14px] text-[#475569]">
              The flag key is immutable and identifies this flag across SDKs.
            </p>
            <div className="mt-4">
              <RenameFlagForm
                slug={slug}
                flagKey={key}
                name={found.flag.name}
                description={found.flag.description}
                canManage={context.canManage}
              />
            </div>
          </Card>

          <Card className="border-[#E11D48]/30">
            <h3 className="text-[16px] font-semibold text-[#E11D48]">Danger zone</h3>
            <p className="mt-1 text-[14px] text-[#475569]">
              Deleting removes this flag and all environment configs. Audit logs remain preserved.
            </p>
            <div className="mt-4">
              <DeleteFlagForm
                slug={slug}
                flagKey={key}
                canManage={context.canManage}
                confirmFailed={query.error === "confirm"}
              />
            </div>
          </Card>
        </aside>
      </div>
    </div>
  );
}
