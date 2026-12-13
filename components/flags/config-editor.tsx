"use client";

import { useActionState, useMemo, useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import type { TargetingOperator } from "@/lib/evaluation";
import { updateFlagConfigAction, type FlagFormState } from "@/server/actions/flags";

export interface EditorEnvironment {
  id: string;
  key: string;
  name: string;
  protected: boolean;
  enabled: boolean;
}

interface DraftRule {
  attribute: string;
  operator: TargetingOperator;
  valuesText: string;
  serve: boolean;
}

interface DraftConfig {
  enabled: boolean;
  rolloutPercent: number;
  rules: DraftRule[];
}

export interface EditorInitialConfig {
  enabled: boolean;
  rolloutPercentage: number; // basis points
  rules: Array<{
    attribute: string;
    operator: TargetingOperator;
    values: string[];
    serve: boolean;
  }>;
}

const OPERATORS: TargetingOperator[] = [
  "equals",
  "notEquals",
  "in",
  "notIn",
  "exists",
  "notExists",
];

const initialState: FlagFormState = {};

function toDraft(config: EditorInitialConfig): DraftConfig {
  return {
    enabled: config.enabled,
    rolloutPercent: Math.round(config.rolloutPercentage / 100),
    rules: config.rules.map((rule) => ({
      attribute: rule.attribute,
      operator: rule.operator,
      valuesText: rule.values.join(", "),
      serve: rule.serve,
    })),
  };
}

function draftToPayload(draft: DraftConfig) {
  return JSON.stringify({
    enabled: draft.enabled,
    rolloutPercentage: Math.round(draft.rolloutPercent * 100),
    rules: draft.rules.map((rule) => ({
      attribute: rule.attribute.trim(),
      operator: rule.operator,
      values:
        rule.operator === "exists" || rule.operator === "notExists"
          ? []
          : rule.valuesText
              .split(",")
              .map((value) => value.trim())
              .filter(Boolean),
      serve: rule.serve,
    })),
  });
}

function sameConfig(a: EditorInitialConfig, b: DraftConfig): boolean {
  const normalized = toDraft(a);
  if (normalized.enabled !== b.enabled) return false;
  if (normalized.rolloutPercent !== b.rolloutPercent) return false;
  if (normalized.rules.length !== b.rules.length) return false;
  return normalized.rules.every((rule, index) => {
    const other = b.rules[index];
    return (
      rule.attribute === other.attribute &&
      rule.operator === other.operator &&
      rule.valuesText === other.valuesText &&
      rule.serve === other.serve
    );
  });
}

function moveRule(rules: DraftRule[], from: number, to: number): void {
  const [moved] = rules.splice(from, 1);
  rules.splice(to, 0, moved!);
}

export function FlagConfigEditor({
  slug,
  flagKey,
  environments,
  initialConfigs,
}: {
  slug: string;
  flagKey: string;
  environments: EditorEnvironment[];
  initialConfigs: Record<string, EditorInitialConfig>;
}) {
  const [envId, setEnvId] = useState(environments[0]?.id ?? "");
  const [drafts, setDrafts] = useState<Record<string, DraftConfig>>(() => {
    const map: Record<string, DraftConfig> = {};
    for (const env of environments) {
      map[env.id] = toDraft(
        initialConfigs[env.id] ?? { enabled: false, rolloutPercentage: 0, rules: [] },
      );
    }
    return map;
  });
  const [state, formAction, pending] = useActionState(updateFlagConfigAction, initialState);

  const selectedEnv = useMemo(
    () => environments.find((env) => env.id === envId),
    [environments, envId],
  );
  const draft = drafts[envId];
  const saved: EditorInitialConfig = initialConfigs[envId] ?? {
    enabled: false,
    rolloutPercentage: 0,
    rules: [],
  };
  const dirty = draft ? !sameConfig(saved, draft) : false;

  function updateDraft(mutate: (draft: DraftConfig) => void) {
    setDrafts((previous) => {
      const copy = { ...previous[envId], rules: [...previous[envId].rules] };
      mutate(copy);
      return { ...previous, [envId]: copy };
    });
  }

  if (!draft || !selectedEnv) return null;

  const envLabel = `in ${selectedEnv.name}`;

  return (
    <div>
      {/* macOS Segmented Environment Switcher */}
      <div
        role="group"
        aria-label="Select environment"
        className="inline-flex flex-wrap items-center gap-1 rounded-[10px] border border-[#DCE4EF] bg-[#F7F9FC] p-1"
      >
        {environments.map((env) => {
          const active = env.id === envId;
          return (
            <button
              key={env.id}
              type="button"
              onClick={() => setEnvId(env.id)}
              aria-pressed={active}
              className={`flex cursor-pointer items-center gap-2 rounded-[7px] px-3.5 py-1.5 text-[14px] font-medium transition-colors ${
                active
                  ? "bg-white font-semibold text-[#091124] shadow-[0_1px_2px_rgba(9,17,36,0.08)] ring-1 ring-[#DCE4EF]"
                  : "text-[#475569] hover:text-[#091124]"
              }`}
            >
              <span
                aria-hidden="true"
                className={
                  env.enabled ? "size-2 rounded-full bg-[#059669]" : "size-2 rounded-full bg-[#94A3B8]"
                }
              />
              <span>{env.name}</span>
              {env.protected ? (
                <span className="rounded-[5px] border border-[#1447E6]/25 bg-[#EEF4FF] px-1.5 py-0.5 text-[12px] font-medium text-[#1447E6]">
                  Protected
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      <form action={formAction} className="mt-5 space-y-5">
        <input type="hidden" name="slug" value={slug} />
        <input type="hidden" name="flagKey" value={flagKey} />
        <input type="hidden" name="environmentId" value={envId} />
        <input type="hidden" name="config" value={draft ? draftToPayload(draft) : ""} />

        {state.error ? (
          <p
            role="alert"
            className="rounded-[8px] border border-[#E11D48]/30 bg-[#FFF1F2] px-4 py-3 text-[14px] text-[#E11D48]"
          >
            {state.error}
          </p>
        ) : null}

        {/* Availability & Rollout Card */}
        <div className="rounded-[12px] border border-[#DCE4EF] bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#091124]">Availability &amp; rollout</h3>
              <p className="mt-1 text-[14px] text-[#475569]">
                {draft.enabled
                  ? `Serving ${envLabel}.`
                  : `Disabled — everyone gets OFF ${envLabel}, regardless of rules.`}
              </p>
            </div>
            <Switch
              checked={draft.enabled}
              disabled={pending}
              onToggle={() =>
                setDrafts((previous) => ({
                  ...previous,
                  [envId]: { ...previous[envId], enabled: !previous[envId].enabled },
                }))
              }
              label={`${draft.enabled ? "Disable" : "Enable"} ${flagKey} ${envLabel}`}
            />
          </div>

          {draft.enabled ? (
            <div className="mt-6 border-t border-[#EDF2F7] pt-5">
              <div className="flex items-center justify-between">
                <Label htmlFor={`rollout-${envId}`}>Rollout percentage</Label>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={0}
                    max={100}
                    value={draft.rolloutPercent}
                    onChange={(event) => {
                      const value = Number(event.target.value);
                      setDrafts((previous) => ({
                        ...previous,
                        [envId]: {
                          ...previous[envId],
                          rolloutPercent: Math.min(100, Math.max(0, value)),
                        },
                      }));
                    }}
                    className="w-20 text-center font-mono tabular"
                    aria-label="Rollout percentage"
                  />
                  <span className="font-mono text-[14px] text-[#475569]">%</span>
                </div>
              </div>

              <div className="mt-4">
                <input
                  id={`rollout-${envId}`}
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={draft.rolloutPercent}
                  onChange={(event) =>
                    setDrafts((previous) => ({
                      ...previous,
                      [envId]: { ...previous[envId], rolloutPercent: Number(event.target.value) },
                    }))
                  }
                  aria-valuetext={`${draft.rolloutPercent} percent`}
                  className="h-2 w-full cursor-pointer rounded-full bg-[#EDF2F7] accent-[#1447E6]"
                />
                <div className="mt-2 flex justify-between font-mono text-[12px] text-[#64748B] tabular">
                  <span>0%</span>
                  <span>25%</span>
                  <span>50%</span>
                  <span>75%</span>
                  <span>100%</span>
                </div>
              </div>

              <p className="mt-3 text-[13.5px] leading-relaxed text-[#475569]">
                Users without a matching rule are bucketed deterministically by SHA-256 — raising this percentage never drops active users.
              </p>
            </div>
          ) : null}
        </div>

        {/* Targeting Rules Card */}
        <div className="rounded-[12px] border border-[#DCE4EF] bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-[16px] font-semibold text-[#091124]">Targeting rules</h3>
              <p className="mt-1 text-[14px] text-[#475569]">
                Evaluated top to bottom. First match overrides the rollout percentage.
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              disabled={pending || draft.rules.length >= 20}
              onClick={() =>
                setDrafts((previous) => ({
                  ...previous,
                  [envId]: {
                    ...previous[envId],
                    rules: [
                      ...previous[envId].rules,
                      { attribute: "", operator: "equals", valuesText: "", serve: true },
                    ],
                  },
                }))
              }
            >
              <Plus aria-hidden="true" className="size-4" />
              <span>Add rule</span>
            </Button>
          </div>

          {draft.rules.length === 0 ? (
            <p className="mt-5 rounded-[8px] border border-dashed border-[#CBD5E1] bg-[#F7F9FC] px-4 py-6 text-center text-[14px] text-[#475569]">
              No rules configured — all traffic follows the rollout percentage.
            </p>
          ) : (
            <ul className="mt-5 space-y-3">
              {draft.rules.map((rule, index) => (
                <li
                  key={index}
                  className="flex flex-wrap items-center gap-2.5 rounded-[10px] border border-[#DCE4EF] bg-[#F7F9FC] p-3.5"
                >
                  <span
                    className="w-6 shrink-0 text-center font-mono text-[13px] font-semibold text-[#475569] tabular"
                    title="Evaluation order"
                  >
                    {index + 1}
                  </span>
                  <Input
                    value={rule.attribute}
                    placeholder="attribute · plan"
                    aria-label={`Rule ${index + 1} attribute`}
                    onChange={(event) =>
                      updateDraft((d) => {
                        d.rules[index].attribute = event.target.value;
                      })
                    }
                    className="w-36 font-mono text-[13.5px]"
                  />
                  <select
                    value={rule.operator}
                    aria-label={`Rule ${index + 1} operator`}
                    onChange={(event) =>
                      updateDraft((d) => {
                        d.rules[index].operator = event.target.value as TargetingOperator;
                      })
                    }
                    className="h-10 cursor-pointer rounded-[8px] border border-[#DCE4EF] bg-white px-3 text-[14px] text-[#091124] transition-colors hover:border-[#CBD5E1] focus:border-[#1447E6] focus:outline-none"
                  >
                    {OPERATORS.map((op) => (
                      <option key={op} value={op}>
                        {op}
                      </option>
                    ))}
                  </select>
                  {rule.operator !== "exists" && rule.operator !== "notExists" ? (
                    <Input
                      value={rule.valuesText}
                      placeholder="pro, enterprise"
                      aria-label={`Rule ${index + 1} values`}
                      onChange={(event) =>
                        updateDraft((d) => {
                          d.rules[index].valuesText = event.target.value;
                        })
                      }
                      className="min-w-44 flex-1 font-mono text-[13.5px]"
                    />
                  ) : null}
                  <button
                    type="button"
                    onClick={() =>
                      setDrafts((previous) => ({
                        ...previous,
                        [envId]: {
                          ...previous[envId],
                          rules: previous[envId].rules.map((r, i) =>
                            i === index ? { ...r, serve: !r.serve } : r,
                          ),
                        },
                      }))
                    }
                    aria-label={`Rule ${index + 1} serves ${rule.serve ? "on" : "off"} — click to change`}
                    className={
                      rule.serve
                        ? "cursor-pointer rounded-[7px] border border-[#059669]/30 bg-[#ECFDF5] px-3 py-1.5 font-mono text-[13px] font-semibold text-[#059669]"
                        : "cursor-pointer rounded-[7px] border border-[#E11D48]/30 bg-[#FFF1F2] px-3 py-1.5 font-mono text-[13px] font-semibold text-[#E11D48]"
                    }
                  >
                    Serve {rule.serve ? "ON" : "OFF"}
                  </button>
                  <span className="ml-auto flex items-center gap-0.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Move rule ${index + 1} up`}
                      disabled={index === 0}
                      onClick={() =>
                        setDrafts((previous) => {
                          const rules = [...previous[envId].rules];
                          moveRule(rules, index, index - 1);
                          return { ...previous, [envId]: { ...previous[envId], rules } };
                        })
                      }
                      className="px-2"
                    >
                      <ArrowUp aria-hidden="true" className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Move rule ${index + 1} down`}
                      disabled={index === draft.rules.length - 1}
                      onClick={() =>
                        setDrafts((previous) => {
                          const rules = [...previous[envId].rules];
                          moveRule(rules, index, index + 1);
                          return { ...previous, [envId]: { ...previous[envId], rules } };
                        })
                      }
                      className="px-2"
                    >
                      <ArrowDown aria-hidden="true" className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Remove rule ${index + 1}`}
                      onClick={() =>
                        setDrafts((previous) => ({
                          ...previous,
                          [envId]: {
                            ...previous[envId],
                            rules: previous[envId].rules.filter((_, i) => i !== index),
                          },
                        }))
                      }
                      className="px-2 text-[#E11D48] hover:bg-[#FFF1F2] hover:text-[#E11D48]"
                    >
                      <Trash2 aria-hidden="true" className="size-4" />
                    </Button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Save Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] px-5 py-3.5">
          {dirty ? (
            <span className="text-[14px] font-medium text-[#B45309]">Unsaved changes {envLabel}</span>
          ) : state.error ? (
            <span className="text-[14px] text-[#E11D48]">Fix errors before saving</span>
          ) : (
            <span className="text-[14px] font-medium text-[#059669]">All changes saved</span>
          )}
          <Button type="submit" variant="cobalt" size="md" disabled={!dirty || pending}>
            {pending ? "Saving…" : `Save ${selectedEnv.name.toLowerCase()} config`}
          </Button>
        </div>
      </form>
    </div>
  );
}
