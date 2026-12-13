"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/field";
import { playgroundEvaluateAction, type PlaygroundState } from "@/server/actions/flags";

const initialState: PlaygroundState = {};

export interface PlaygroundEnvironment {
  id: string;
  key: string;
  name: string;
}

export function Playground({
  slug,
  flagKey,
  environments,
}: {
  slug: string;
  flagKey: string;
  environments: PlaygroundEnvironment[];
}) {
  const [state, formAction, pending] = useActionState(playgroundEvaluateAction, initialState);

  return (
    <div className="rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] p-6">
      <h3 className="text-[16px] font-semibold text-[#091124]">Evaluation playground</h3>
      <p className="mt-1 text-[14px] text-[#475569]">
        Test a sample user context using the exact public API evaluator.
      </p>

      <form action={formAction} className="mt-5 space-y-4">
        <input type="hidden" name="slug" value={slug} />
        <input type="hidden" name="flagKey" value={flagKey} />

        <div className="space-y-1.5">
          <Label htmlFor="playground-env">Environment</Label>
          <select
            id="playground-env"
            name="environmentId"
            defaultValue={environments[0]?.id}
            className="h-10 w-full cursor-pointer rounded-[8px] border border-[#DCE4EF] bg-white px-3 text-[14px] text-[#091124] transition-colors hover:border-[#CBD5E1] focus:border-[#1447E6] focus:outline-none"
          >
            {environments.map((env) => (
              <option key={env.id} value={env.id}>
                {env.name}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="targeting-key">Targeting key</Label>
          <Input id="targeting-key" name="targetingKey" placeholder="user_123" />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="attributes">Attributes (JSON)</Label>
          <Input
            id="attributes"
            name="attributes"
            className="font-mono text-[13.5px]"
            placeholder='{"plan":"pro"}'
          />
        </div>

        <Button type="submit" variant="primary" className="w-full" disabled={pending}>
          {pending ? "Evaluating…" : "Run evaluation"}
        </Button>
      </form>

      {state.error ? (
        <p
          role="alert"
          className="mt-4 rounded-[8px] border border-[#E11D48]/30 bg-[#FFF1F2] px-3.5 py-2.5 font-mono text-[13px] text-[#E11D48]"
        >
          {state.error}
        </p>
      ) : state.summary ? (
        <div className="mt-4 rounded-[8px] border border-[#DCE4EF] bg-white px-4 py-3 font-mono text-[13px]">
          <span
            className={`font-semibold ${
              state.summary === "ON" ? "text-[#059669]" : "text-[#475569]"
            }`}
          >
            {state.summary}
          </span>{" "}
          <span className="text-[#475569]">{state.detail}</span>
        </div>
      ) : null}
    </div>
  );
}
