import Link from "next/link";
import { ArrowRight, Code2, Compass, Shield, Zap } from "lucide-react";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { Button } from "@/components/ui/button";

import { getCurrentUser } from "@/server/auth/current-user";

export default async function AboutPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#111111] antialiased">
      <PublicHeader user={user} activeSection="about" />

      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          {/* Header */}
          <div>
            <span className="caption uppercase tracking-wider text-[#6b7280]">Our Mission</span>
            <h1 className="mt-2 text-4xl font-[600] tracking-[-1.5px] text-[#111111] sm:text-5xl">
              Why we built Flint.
            </h1>
            <p className="mt-6 text-[18px] leading-[1.6] text-[#374151]">
              Deploying code and releasing features should never be the same event.
            </p>
          </div>

          <div className="mt-10 space-y-8 text-[15px] leading-[1.7] text-[#374151]">
            <p>
              In traditional software development, shipping a new feature means merging a pull request and exposing 100% of production traffic to brand new code simultaneously. When a bug or unexpected database regression appears, fixing it requires opening an incident, writing a hotfix, waiting for a 15-minute CI/CD build, and redeploying the entire service.
            </p>

            <p>
              <strong>Flint decouples deployment from release.</strong> By evaluating boolean flags and canary percentages in sub-millisecond in-memory operations, engineering teams can ship code dark to production days in advance, test with internal employees, and ramp traffic gradually from 1% to 100% with immediate killswitch controls.
            </p>
          </div>

          {/* Core Engineering Principles */}
          <div className="mt-14 border-t border-[#e5e7eb] pt-12">
            <h2 className="text-2xl font-[600] tracking-tight text-[#111111]">
              Engineering Principles
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-6">
                <div className="flex size-9 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white">
                  <Compass className="size-4 text-[#111111]" />
                </div>
                <h3 className="mt-4 text-base font-[600] text-[#111111]">1. Determinism First</h3>
                <p className="mt-1.5 text-[13px] text-[#6b7280]">
                  No random dice rolling. We compute SHA-256 hash rings so that users stay sticky in their cohorts and never bounce out of an active feature.
                </p>
              </div>

              <div className="rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-6">
                <div className="flex size-9 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white">
                  <Zap className="size-4 text-[#111111]" />
                </div>
                <h3 className="mt-4 text-base font-[600] text-[#111111]">2. Zero-Dependency Footprint</h3>
                <p className="mt-1.5 text-[13px] text-[#6b7280]">
                  SDKs should be lightweight, fast, and simple. Our TypeScript client is a pure fetch wrapper with zero runtime dependencies.
                </p>
              </div>

              <div className="rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-6">
                <div className="flex size-9 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white">
                  <Shield className="size-4 text-[#111111]" />
                </div>
                <h3 className="mt-4 text-base font-[600] text-[#111111]">3. Correctness &gt; Security &gt; Maintainability</h3>
                <p className="mt-1.5 text-[13px] text-[#6b7280]">
                  We prioritize mathematical correctness and security over quick hacks. Every boundary enforces strict Zod schemas and parameterized SQL.
                </p>
              </div>

              <div className="rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-6">
                <div className="flex size-9 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white">
                  <Code2 className="size-4 text-[#111111]" />
                </div>
                <h3 className="mt-4 text-base font-[600] text-[#111111]">4. Calm Developer Tools</h3>
                <p className="mt-1.5 text-[13px] text-[#6b7280]">
                  We reject bloated enterprise dashboards and noisy animations in favor of typography-led, precise, and responsive developer tooling.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-[14px] border border-[#e5e7eb] bg-[#f8f9fa] p-8 text-center sm:p-12">
            <h3 className="text-2xl font-[600] text-[#111111]">Start shipping with confidence</h3>
            <p className="mt-2 text-sm text-[#6b7280]">
              Create an account in 30 seconds and flip your first feature flag.
            </p>
            <div className="mt-6">
              <Link href="/register">
                <Button size="md">
                  Get started
                  <ArrowRight className="ml-1.5 size-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
