"use client";

import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { FieldError, Label } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { loginAction, type AuthFormState } from "@/server/actions/auth";

const initialState: AuthFormState = {};

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {state.error ? (
        <p
          role="alert"
          className="rounded-[10px] border border-[#E11D48]/30 bg-[#FFF1F2] px-3.5 py-2.5 text-[14px] text-[#E11D48]"
        >
          {state.error}
        </p>
      ) : null}

      <div className="space-y-1.5">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="you@company.com"
          defaultValue={state.values?.email}
          invalid={Boolean(state.fieldErrors?.email)}
          className="h-11 rounded-[10px]"
        />
        <FieldError messages={state.fieldErrors?.email} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          placeholder="Enter your password"
          invalid={Boolean(state.fieldErrors?.password)}
          className="h-11 rounded-[10px]"
        />
        <FieldError messages={state.fieldErrors?.password} />
      </div>

      <Button
        type="submit"
        disabled={pending}
        className="mt-2 h-11 w-full rounded-full bg-[#091124] text-[14px] font-semibold text-white hover:bg-[#1D63FF]"
      >
        {pending ? "Signing in…" : "Sign In"}
      </Button>
    </form>
  );
}
