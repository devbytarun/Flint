"use client";

import { Check, Copy, Flag, Search } from "lucide-react";
import Link from "next/link";
import { useMemo, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Switch } from "@/components/ui/switch";
import { relativeTime } from "@/lib/relative-time";
import { toggleFlagAction } from "@/server/actions/flags";

export interface MatrixEnvironment {
  id: string;
  key: string;
  name: string;
  protected: boolean;
}

export interface MatrixRow {
  flagKey: string;
  flagName: string;
  updatedAt: string;
  configs: Record<string, { enabled: boolean; rolloutPercentage: number } | undefined>;
}

interface PendingConfirm {
  flagKey: string;
  flagName: string;
  environmentId: string;
  environmentName: string;
  nextEnabled: boolean;
}

type StatusFilter = "all" | "prod-on" | "prod-off";

export function FlagsMatrix({
  slug,
  environments,
  rows,
  canManage,
}: {
  slug: string;
  environments: MatrixEnvironment[];
  rows: MatrixRow[];
  canManage: boolean;
}) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [pendingKey, setPendingKey] = useState<string | null>(null);
  const [confirmToggle, setConfirmToggle] = useState<PendingConfirm | null>(null);
  const [, startTransition] = useTransition();

  const prodEnv = useMemo(
    () => environments.find((env) => env.key === "production"),
    [environments],
  );

  function commitToggle(flagKey: string, environmentId: string): void {
    const formData = new FormData();
    formData.set("slug", slug);
    formData.set("flagKey", flagKey);
    formData.set("environmentId", environmentId);
    setPendingKey(`${flagKey}:${environmentId}`);
    startTransition(async () => {
      await toggleFlagAction(formData);
      setPendingKey(null);
      setConfirmToggle(null);
    });
  }

  function handleSwitchClick(
    row: MatrixRow,
    env: MatrixEnvironment,
    currentlyEnabled: boolean,
  ): void {
    if (env.protected) {
      setConfirmToggle({
        flagKey: row.flagKey,
        flagName: row.flagName,
        environmentId: env.id,
        environmentName: env.name,
        nextEnabled: !currentlyEnabled,
      });
      return;
    }
    commitToggle(row.flagKey, env.id);
  }

  function handleCopyKey(flagKey: string): void {
    navigator.clipboard.writeText(flagKey);
    setCopiedKey(flagKey);
    setTimeout(() => setCopiedKey(null), 1500);
  }

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesText =
        !needle ||
        row.flagKey.toLowerCase().includes(needle) ||
        row.flagName.toLowerCase().includes(needle);

      if (!matchesText) return false;
      if (statusFilter === "all" || !prodEnv) return true;

      const prodEnabled = Boolean(row.configs[prodEnv.id]?.enabled);
      return statusFilter === "prod-on" ? prodEnabled : !prodEnabled;
    });
  }, [rows, query, statusFilter, prodEnv]);

  if (rows.length === 0) {
    return (
      <EmptyState
        icon={<Flag aria-hidden="true" className="size-7" />}
        title="No flags yet"
        description="Flags start disabled in every environment. Flip them per environment when you're ready to ship."
      />
    );
  }

  return (
    <div>
      {/* Search + Status Filter Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-sm">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-[#64748B]"
          />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by flag key or name…"
            aria-label="Filter flags"
            className="h-10 w-full rounded-[8px] border border-[#DCE4EF] bg-white pl-10 pr-3.5 text-[14px] text-[#091124] placeholder:text-[#64748B] transition-colors focus:border-[#2388FF] focus:outline-none focus:ring-2 focus:ring-[#2388FF]/15"
          />
        </div>

        <div
          role="group"
          aria-label="Filter by production status"
          className="inline-flex rounded-[9px] border border-[#E6E8ED] bg-[#F7F8FA] p-1"
        >
          {(
            [
              { id: "all", label: "All flags" },
              { id: "prod-on", label: "Active in Prod" },
              { id: "prod-off", label: "Disabled in Prod" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setStatusFilter(item.id)}
              className={`rounded-[6px] px-3 py-1 text-[13px] font-medium transition-colors ${
                statusFilter === item.id
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.06)]"
                  : "text-[#475569] hover:text-[#091124]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-x-auto rounded-[12px] border border-[#DCE4EF] bg-white">
        <table className="w-full min-w-[680px] text-left text-[14px]">
          <thead>
            <tr className="border-b border-[#DCE4EF] bg-[#F7F9FC] text-[13px] text-[#475569]">
              <th scope="col" className="px-5 py-3.5 font-semibold">
                Flag
              </th>
              {environments.map((env) => (
                <th key={env.id} scope="col" className="px-5 py-3.5 font-semibold">
                  <span className="inline-flex items-center gap-2">
                    <span>{env.name}</span>
                    {env.protected ? (
                      <span className="rounded-[5px] border border-[#1447E6]/25 bg-[#EEF4FF] px-1.5 py-0.5 text-[12px] font-medium text-[#1447E6]">
                        Protected
                      </span>
                    ) : null}
                  </span>
                </th>
              ))}
              <th scope="col" className="hidden px-5 py-3.5 font-semibold md:table-cell">
                Updated
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EDF2F7]">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={environments.length + 2}
                  className="px-5 py-10 text-center text-[14px] text-[#64748B]"
                >
                  No flags match your current filter.
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr key={row.flagKey} className="transition-colors hover:bg-[#F7F9FC]/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/project/${slug}/flags/${row.flagKey}`}
                        className="font-mono text-[14px] font-semibold text-[#1447E6] hover:underline"
                      >
                        {row.flagKey}
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleCopyKey(row.flagKey)}
                        aria-label={`Copy ${row.flagKey}`}
                        title="Copy flag key"
                        className="rounded p-1 text-[#64748B] transition-colors hover:bg-[#EDF2F7] hover:text-[#091124]"
                      >
                        {copiedKey === row.flagKey ? (
                          <Check className="size-3.5 text-[#059669]" aria-hidden="true" />
                        ) : (
                          <Copy className="size-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    <span className="mt-0.5 block text-[14px] text-[#475569]">{row.flagName}</span>
                  </td>
                  {environments.map((env) => {
                    const config = row.configs[env.id];
                    if (!config) {
                      return (
                        <td key={env.id} className="px-5 py-4 text-[#64748B]">
                          —
                        </td>
                      );
                    }
                    const pct = Math.round(config.rolloutPercentage / 100);
                    const stateText = !config.enabled
                      ? "Off"
                      : pct === 100
                        ? "On · 100%"
                        : `On · ${pct}%`;
                    const isPending = pendingKey === `${row.flagKey}:${env.id}`;

                    return (
                      <td key={env.id} className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          {canManage ? (
                            <Switch
                              checked={config.enabled}
                              disabled={isPending}
                              onToggle={() => handleSwitchClick(row, env, config.enabled)}
                              label={`${config.enabled ? "Disable" : "Enable"} ${row.flagKey} in ${env.name}`}
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className={
                                config.enabled
                                  ? "size-2.5 shrink-0 rounded-full bg-[#059669]"
                                  : "size-2.5 shrink-0 rounded-full bg-[#94A3B8]"
                              }
                            />
                          )}
                          <span
                            className={`font-mono text-[13px] tabular ${
                              config.enabled ? "font-semibold text-[#091124]" : "text-[#64748B]"
                            }`}
                          >
                            {stateText}
                          </span>
                        </div>
                      </td>
                    );
                  })}
                  <td className="hidden whitespace-nowrap px-5 py-4 text-[13px] text-[#64748B] md:table-cell">
                    {relativeTime(new Date(row.updatedAt))}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Confirmation dialog for protected environment toggles */}
      <Dialog
        open={Boolean(confirmToggle)}
        onOpenChange={(open) => {
          if (!open && !pendingKey) setConfirmToggle(null);
        }}
      >
        {confirmToggle ? (
          <DialogContent
            title={`${confirmToggle.nextEnabled ? "Enable" : "Disable"} ${confirmToggle.flagKey} in ${confirmToggle.environmentName}?`}
            description={
              confirmToggle.nextEnabled
                ? `This will immediately evaluate “${confirmToggle.flagName}” for live ${confirmToggle.environmentName} traffic according to its targeting rules and rollout percentage.`
                : `This acts as a killswitch in ${confirmToggle.environmentName}. All incoming evaluations for “${confirmToggle.flagName}” will immediately return false.`
            }
            width={440}
            footer={
              <>
                <DialogClose asChild>
                  <Button variant="secondary" disabled={Boolean(pendingKey)}>
                    Cancel
                  </Button>
                </DialogClose>
                <Button
                  variant={confirmToggle.nextEnabled ? "cobalt" : "danger"}
                  loading={Boolean(pendingKey)}
                  onClick={() =>
                    commitToggle(confirmToggle.flagKey, confirmToggle.environmentId)
                  }
                >
                  {confirmToggle.nextEnabled
                    ? `Enable in ${confirmToggle.environmentName}`
                    : `Disable in ${confirmToggle.environmentName}`}
                </Button>
              </>
            }
          />
        ) : null}
      </Dialog>
    </div>
  );
}
