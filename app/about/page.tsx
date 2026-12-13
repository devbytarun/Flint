import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/server/auth/current-user";

const PRINCIPLES = [
  {
    code: "01",
    title: "Determinism first",
    body: "SHA-256 hash rings keep subjects sticky in their cohorts across ramps and flag key renames.",
  },
  {
    code: "02",
    title: "Zero-dependency SDK footprint",
    body: "The bundled TypeScript client wraps standard fetch with zero external runtime packages.",
  },
  {
    code: "03",
    title: "Strict boundary validation",
    body: "Every Server Action and API route validates input with Zod and executes parameterized SQL.",
  },
  {
    code: "04",
    title: "Built for direct operation",
    body: "High-contrast typography, environment badges, and sub-millisecond evaluation without bloat.",
  },
];

export default async function AboutPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#091124] antialiased">
      <PublicHeader user={user} activeSection="about" />

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[960px] px-5 sm:px-8">
          <div className="border-b border-[#DCE4EF] pb-10">
            <h1 className="display-lg text-[#091124]">
              Decouple deployment from feature release.
            </h1>
            <p className="mt-4 max-w-2xl text-[18px] leading-[1.6] text-[#334155]">
              Deploying code and exposing features to production traffic are separate operational risks. Flint separates them cleanly.
            </p>
          </div>

          <div className="mt-10 space-y-6 text-[15px] leading-[1.7] text-[#334155]">
            <p>
              In conventional release flows, merging a pull request exposes 100% of production users to new code simultaneously. Fixing a database regression or edge-case bug means reverting, running CI/CD, and redeploying the entire application.
            </p>
            <p>
              Flint evaluates boolean flags, targeting rules, and deterministic rollout percentages in sub-millisecond in-memory operations. Teams ship code dark, verify with internal staff or beta plans, and ramp traffic safely with instant killswitches.
            </p>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-[#091124]">
              Engineering principles
            </h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.code}
                  className="rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] p-6"
                >
                  <span className="font-mono text-[12px] font-semibold text-[#1447E6]">
                    {item.code}
                  </span>
                  <h3 className="mt-2 text-[16px] font-semibold text-[#091124]">{item.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.55] text-[#475569]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[14px] p-8 text-white sm:flex-row sm:items-center sm:p-10"
            style={{
              background: "linear-gradient(135deg, #060D24 0%, #1447E6 100%)",
            }}
          >
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">Start shipping with control</h3>
              <p className="mt-1.5 text-sm text-[#DAE6FF]">
                Provision isolated environments and flip your first flag in under a minute.
              </p>
            </div>
            <Link href="/register" className="shrink-0">
              <Button className="bg-white text-[#081235] hover:bg-[#EAF1FF]">
                <span>Get started</span>
                <ArrowRight className="size-4 text-[#1447E6]" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
