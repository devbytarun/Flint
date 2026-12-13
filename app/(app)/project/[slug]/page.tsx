import Link from "next/link";
import { ChevronRight, KeyRound, ScrollText } from "lucide-react";
import { notFound, redirect } from "next/navigation";
import { count, eq } from "drizzle-orm";

import { db } from "@/db";
import { apiKeys } from "@/db/schema";
import { Badge } from "@/components/ui/badge";
import { getCurrentUser } from "@/server/auth/current-user";
import { getProjectContext } from "@/server/services/project-service";
import { getProjectFlagStats, listFlagsWithEnvironments } from "@/server/services/flag-service";

export const metadata = { title: "Overview" };

export default async function ProjectOverviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const context = await getProjectContext(slug, user.id);
  if (!context) notFound();

  const [stats, { rows: flagRows }, [keyCount]] = await Promise.all([
    getProjectFlagStats(context.project.id),
    listFlagsWithEnvironments(context.project.id),
    db.select({ count: count() }).from(apiKeys).where(eq(apiKeys.projectId, context.project.id)),
  ]);

  const production = stats.byEnvironment.find((env) => env.key === "production");

  return (
    <div className="max-w-5xl space-y-10">
      <div className="border-b border-[#DCE4EF] pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-[#091124]">Overview</h1>
        <p className="mt-1 text-[14px] text-[#475569]">
          {context.project.description || "Environment availability, recent flag changes, and active API keys."}
        </p>
      </div>

      {/* Summary Strip */}
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] p-5">
          <dt className="text-[14px] font-medium text-[#475569]">Total flags</dt>
          <dd className="mt-2 font-mono text-[28px] font-semibold leading-none text-[#091124] tabular">
            {stats.totalFlags}
          </dd>
        </div>
        <div className="rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] p-5">
          <dt className="text-[14px] font-medium text-[#475569]">Serving in production</dt>
          <dd className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-[28px] font-semibold leading-none text-[#091124] tabular">
              {production?.enabled ?? 0}
            </span>
            <span className="font-mono text-[14px] text-[#64748B] tabular">
              of {production?.total ?? 0}
            </span>
          </dd>
        </div>
        <div className="rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] p-5">
          <dt className="text-[14px] font-medium text-[#475569]">API keys</dt>
          <dd className="mt-2 font-mono text-[28px] font-semibold leading-none text-[#091124] tabular">
            {keyCount?.count ?? 0}
          </dd>
        </div>
      </dl>

      {/* Environments */}
      <section>
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[16px] font-semibold tracking-tight text-[#091124]">Environments</h2>
          <Link
            href={`/project/${slug}/flags`}
            className="text-[14px] font-medium text-[#1447E6] hover:text-[#0E36B5]"
          >
            Open flag matrix
          </Link>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {stats.byEnvironment.map((env) => (
            <Link
              key={env.key}
              href={`/project/${slug}/flags`}
              className={`group rounded-[12px] border p-5 transition-colors ${
                env.protected
                  ? "border-[#1447E6]/30 bg-[#EEF4FF]/45 hover:border-[#1447E6]"
                  : "border-[#DCE4EF] bg-white hover:border-[#CBD5E1] hover:bg-[#F7F9FC]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-[#091124]">{env.name}</h3>
                {env.protected ? <Badge tone="accent">Protected</Badge> : null}
              </div>

              <p className="mt-3 flex items-center gap-2 text-[14px] text-[#334155]">
                <span
                  aria-hidden="true"
                  className={
                    env.enabled > 0
                      ? "size-2 rounded-full bg-[#059669]"
                      : "size-2 rounded-full bg-[#94A3B8]"
                  }
                />
                <span className="font-mono text-[13px] font-semibold text-[#091124] tabular">
                  {env.enabled} / {env.total}
                </span>
                <span>enabled</span>
              </p>

              <p className="mt-3 font-mono text-[13px] text-[#64748B]">{env.key}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recently changed flags */}
      <section>
        <h2 className="text-[16px] font-semibold tracking-tight text-[#091124]">
          Recently updated flags
        </h2>
        <div className="mt-4 overflow-hidden rounded-[12px] border border-[#DCE4EF] bg-white">
          {flagRows.length === 0 ? (
            <p className="px-5 py-8 text-center text-[14px] text-[#64748B]">
              No flags yet — create one to start rolling out.
            </p>
          ) : (
            <ul className="divide-y divide-[#EDF2F7]">
              {[...flagRows]
                .sort((a, b) => b.flag.updatedAt.getTime() - a.flag.updatedAt.getTime())
                .slice(0, 5)
                .map(({ flag }) => (
                  <li key={flag.id}>
                    <Link
                      href={`/project/${slug}/flags/${flag.key}`}
                      className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-[#F7F9FC]"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="font-mono text-[14px] font-semibold text-[#1447E6]">
                          {flag.key}
                        </span>
                        <span className="truncate text-[14px] text-[#475569]">{flag.name}</span>
                      </div>
                      <ChevronRight className="size-4 shrink-0 text-[#94A3B8]" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
            </ul>
          )}
        </div>
      </section>

      <div className="flex flex-wrap gap-6 border-t border-[#EDF2F7] pt-6 text-[14px] font-medium text-[#475569]">
        <Link
          href={`/project/${slug}/audit`}
          className="inline-flex items-center gap-2 transition-colors hover:text-[#091124]"
        >
          <ScrollText aria-hidden="true" className="size-4 text-[#1447E6]" />
          <span>View audit log</span>
        </Link>
        <Link
          href={`/project/${slug}/keys`}
          className="inline-flex items-center gap-2 transition-colors hover:text-[#091124]"
        >
          <KeyRound aria-hidden="true" className="size-4 text-[#1447E6]" />
          <span>Manage API keys</span>
        </Link>
      </div>
    </div>
  );
}
