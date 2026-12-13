import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { AuthenticatedHome } from "@/components/app/authenticated-home";
import { BentoShowcase } from "@/components/landing/bento-showcase";
import { BlueCurlAccent } from "@/components/landing/blue-curl";
import { HeroTopology } from "@/components/landing/hero-topology";
import { InteractiveApiTerminal } from "@/components/landing/interactive-api-terminal";
import { PublicFooter } from "@/components/public/public-footer";
import { getCurrentUser } from "@/server/auth/current-user";
import { getWorkspaceOverviewForUser } from "@/server/services/project-service";

const GOVERNANCE_LEDGER = [
  {
    code: "01",
    title: "Isolated environments by default",
    spec: "Every project provisions development, staging, and production automatically so test toggles never reach live customers.",
  },
  {
    code: "02",
    title: "Role-based production access",
    spec: "Owner, Admin, and Member permissions control who can toggle production flags, edit targeting rules, or revoke API keys.",
  },
  {
    code: "03",
    title: "Environment-scoped API keys",
    spec: "Keys bind to one environment at creation, display once for safe secret storage, and revoke immediately if exposed.",
  },
  {
    code: "04",
    title: "Full change history per flag",
    spec: "Every toggle, rollout percentage change, and rule update captures the acting teammate, timestamp, and exact before/after diff.",
  },
];

export default async function HomePage() {
  const user = await getCurrentUser();

  if (user) {
    const overview = await getWorkspaceOverviewForUser(user.id);
    return <AuthenticatedHome user={user} overview={overview} />;
  }

  return (
    <div className="min-h-svh bg-white text-[#091124] antialiased">
      {/* 1. Midnight-Cobalt Hero + Live Dashboard Above the Fold */}
      <HeroTopology />

      <main id="main-content">
        {/* 2. Deterministic Rollouts & Diffs Bento */}
        <BentoShowcase />

        {/* 3. Developer API & SDK Workbench with Blue Curl Editorial Accents */}
        <section
          id="developers"
          className="relative overflow-hidden scroll-mt-20 border-b border-[#DCE4EF] bg-white py-20 sm:py-24"
        >
          <BlueCurlAccent
            variant="wave"
            className="pointer-events-none absolute -top-2 right-12 hidden h-14 w-64 lg:block"
          />
          <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <h2 className="display-md text-balance text-[#091124]">
                  One HTTP call or the TypeScript SDK.
                </h2>
                <p className="body-md mt-3 text-[16px] text-[#334155]">
                  Evaluate multiple flag keys in a single request with user context, predictable JSON responses, and rate-limit headers.
                </p>
              </div>
              <Link
                href="/docs#api"
                className="inline-flex shrink-0 items-center gap-1.5 text-[14px] font-semibold text-[#1447E6] transition-colors hover:text-[#0E36B5]"
              >
                <span>Open API reference</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10">
              <InteractiveApiTerminal />
            </div>
          </div>
        </section>

        {/* 4. Team Governance & Production Safety Ledger */}
        <section
          id="security"
          className="relative overflow-hidden scroll-mt-20 border-b border-[#DCE4EF] bg-[#F7F9FC] py-20 sm:py-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flint-blueprint-grid-subtle opacity-55"
          />
          <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 className="display-md text-balance text-[#091124]">
                  Built to keep production safe.
                </h2>
                <p className="body-md mt-4 text-[16px] text-[#334155]">
                  Keep experimental flags in staging, restrict production changes to authorized teammates, and trace every rollout adjustment back to an exact diff.
                </p>
                <div className="mt-7 flex items-center gap-5">
                  <Link
                    href="/security"
                    className="inline-flex items-center gap-2 rounded-[8px] border border-[#DCE4EF] bg-white px-4 py-2.5 text-[14px] font-semibold text-[#091124] shadow-xs transition-colors hover:border-[#2563EB] hover:text-[#1447E6]"
                  >
                    <span>Read security details</span>
                    <ArrowRight className="size-4 text-[#1447E6]" aria-hidden="true" />
                  </Link>
                  <BlueCurlAccent variant="corner-loop" className="hidden h-12 w-32 sm:block" />
                </div>
              </div>

              <div className="divide-y divide-[#DCE4EF] rounded-[12px] border border-[#DCE4EF] bg-white shadow-[0_6px_20px_rgba(20,71,230,0.04)] lg:col-span-7">
                {GOVERNANCE_LEDGER.map((row) => (
                  <div
                    key={row.code}
                    className="grid gap-3 p-6 sm:grid-cols-[44px_1fr] sm:items-start sm:gap-5"
                  >
                    <span className="font-mono text-[13px] font-semibold text-[#1447E6]">
                      {row.code}
                    </span>
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#091124]">{row.title}</h3>
                      <p className="mt-1.5 text-[14px] leading-[1.6] text-[#334155]">{row.spec}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. Cobalt Atmospheric Closing Call-to-Action */}
        <section
          className="relative overflow-hidden py-20 sm:py-24"
          style={{
            background: "linear-gradient(180deg, #09206E 0%, #060C22 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flint-blueprint-grid opacity-55"
          />
          <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
            <div className="max-w-xl">
              <h2 className="text-balance text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[42px]">
                Deploy with confidence. Toggle in one click.
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#DAE6FF]">
                Create a project, isolate your environments automatically, and ship your first feature flag.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/register"
                className="inline-flex h-11 items-center gap-2 rounded-[9px] bg-white px-6 text-[14px] font-semibold text-[#081235] transition-colors hover:bg-[#EAF1FF]"
              >
                <span>Create free account</span>
                <ArrowRight className="size-4 text-[#1447E6]" aria-hidden="true" />
              </Link>
              <Link
                href="/login"
                className="inline-flex h-11 items-center rounded-[9px] border border-white/25 bg-white/10 px-6 text-[14px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/18"
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
