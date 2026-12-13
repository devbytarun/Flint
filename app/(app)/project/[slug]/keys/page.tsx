import { KeyRound } from "lucide-react";
import { notFound, redirect } from "next/navigation";

import { CreateApiKeyForm } from "@/components/api-keys/create-api-key-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { getCurrentUser } from "@/server/auth/current-user";
import { revokeApiKeyAction } from "@/server/actions/api-keys";
import { listApiKeys } from "@/server/services/api-key-service";
import { getProjectContext, listEnvironmentsForProject } from "@/server/services/project-service";
import { relativeTime } from "@/lib/relative-time";

export const metadata = { title: "API keys" };

export default async function ApiKeysPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const context = await getProjectContext(slug, user.id);
  if (!context) notFound();

  const [keys, environments] = await Promise.all([
    listApiKeys(context.project.id),
    listEnvironmentsForProject(context.project.id),
  ]);

  return (
    <div className="max-w-5xl">
      <div className="border-b border-[#DCE4EF] pb-5">
        <h1 className="text-2xl font-semibold tracking-tight text-[#091124]">API keys</h1>
        <p className="mt-1 text-[14px] text-[#475569]">
          Keys bind to a single environment and evaluate flags in read-only mode.
        </p>
      </div>

      <div className="mt-6 rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] p-6">
        <CreateApiKeyForm
          slug={slug}
          environments={environments.map((env) => ({ id: env.id, key: env.key, name: env.name }))}
        />
      </div>

      <h2 className="mt-10 text-[16px] font-semibold text-[#091124]">
        Existing keys{keys.length > 0 ? ` (${keys.length})` : ""}
      </h2>

      <div className="mt-4">
        {keys.length === 0 ? (
          <EmptyState
            icon={<KeyRound aria-hidden="true" className="size-6" />}
            title="No API keys yet"
            description="Create a scoped key so your application can start evaluating flags in this project."
          />
        ) : (
          <div className="overflow-x-auto rounded-[12px] border border-[#DCE4EF] bg-white">
            <table className="w-full min-w-[560px] text-left text-[14px]">
              <thead>
                <tr className="border-b border-[#DCE4EF] bg-[#F7F9FC] text-[13px] text-[#475569]">
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Name
                  </th>
                  <th scope="col" className="hidden px-5 py-3.5 font-semibold sm:table-cell">
                    Token prefix
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">
                    Environment
                  </th>
                  <th scope="col" className="hidden px-5 py-3.5 font-semibold md:table-cell">
                    Last used
                  </th>
                  <th scope="col" className="px-5 py-3.5 text-right font-semibold">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF2F7]">
                {keys.map(({ apiKey, environment }) => (
                  <tr key={apiKey.id} className="transition-colors hover:bg-[#F7F9FC]/70">
                    <td className="px-5 py-4 font-medium text-[#091124]">{apiKey.name}</td>
                    <td className="hidden px-5 py-4 font-mono text-[13px] text-[#475569] sm:table-cell">
                      {apiKey.displayToken}…
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-2 text-[14px] text-[#091124]">
                        {environment.name}
                        {environment.key === "production" ? (
                          <Badge tone="accent">Protected</Badge>
                        ) : null}
                      </span>
                    </td>
                    <td className="hidden whitespace-nowrap px-5 py-4 text-[13px] text-[#64748B] md:table-cell">
                      {apiKey.lastUsedAt ? relativeTime(apiKey.lastUsedAt) : "Never used"}
                    </td>
                    <td className="px-5 py-4 text-right">
                      {apiKey.revokedAt ? (
                        <Badge tone="danger">revoked</Badge>
                      ) : context.canManage ? (
                        <form action={revokeApiKeyAction}>
                          <input type="hidden" name="slug" value={slug} />
                          <input type="hidden" name="apiKeyId" value={apiKey.id} />
                          <Button
                            variant="danger"
                            size="sm"
                            type="submit"
                          >
                            Revoke
                          </Button>
                        </form>
                      ) : (
                        <Badge tone="success">active</Badge>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="mt-5 rounded-[10px] border border-dashed border-[#CBD5E1] bg-[#F7F9FC] px-4 py-3 text-[13.5px] leading-relaxed text-[#475569]">
        API tokens are shown once at creation and stored strictly as irreversible hashes. Revoke and regenerate a key if it is exposed.
      </p>
    </div>
  );
}
