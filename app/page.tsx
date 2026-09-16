import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  GitBranch,
  History,
  KeyRound,
  Lock,
  Shield,
  Sliders,
  Target,
  Zap,
} from "lucide-react";

import { AuthenticatedHome } from "@/components/app/authenticated-home";
import { HeroProductMockup } from "@/components/landing/hero-product-mockup";
import { HowItWorksButton } from "@/components/landing/how-it-works-button";
import { InteractiveApiTerminal } from "@/components/landing/interactive-api-terminal";
import { InteractiveRolloutSimulator } from "@/components/landing/interactive-rollout-simulator";
import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/server/auth/current-user";
import { getWorkspaceOverviewForUser } from "@/server/services/project-service";

export default async function HomePage() {
  const user = await getCurrentUser();

  if (user) {
    const overview = await getWorkspaceOverviewForUser(user.id);
    return <AuthenticatedHome user={user} overview={overview} />;
  }

  return (
    <div className="min-h-svh bg-white text-[#111111] antialiased selection:bg-[#111111] selection:text-white">
      {/* Reusable Public Header */}
      <PublicHeader />

      <main>
        {/* ================================================================= */}
        {/* 2. HERO SECTION (Expansive Surface, 58/42 Split, Product-First)    */}
        {/* ================================================================= */}
        <section className="border-b border-[#e5e7eb] bg-white py-14 sm:py-20 lg:py-24">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
            <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left Column (~58%): Typography-Led Primary Focus */}
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-[#f8f9fa] px-3.5 py-1 text-[13px] font-[500] text-[#374151]">
                  <span className="size-2 rounded-full bg-[#10b981]" />
                  <span>Developer-First Feature Management</span>
                </div>

                <h1 className="mt-6 text-4xl font-[600] tracking-[-1.8px] text-[#111111] sm:text-5xl lg:text-[60px] lg:leading-[1.06]">
                  Control feature releases without redeploying.
                </h1>

                <p className="mt-6 max-w-2xl text-[17px] leading-[1.6] text-[#374151] sm:text-[18px]">
                  Create, target, and progressively roll out features from a developer-first control plane. Eliminate release risk with instant killswitches and deterministic bucketing.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link href="/register">
                    <Button size="md" className="h-11 px-7 text-[15px]">
                      Get started
                      <ArrowRight className="ml-1.5 size-4" />
                    </Button>
                  </Link>
                  <HowItWorksButton>
                    See how it works
                  </HowItWorksButton>
                </div>

                {/* Technical status banner */}
                <div className="mt-10 flex flex-wrap items-center gap-5 text-[14px] text-[#6b7280]">
                  <div className="flex items-center gap-1.5 font-mono">
                    <Check className="size-4 text-[#10b981]" />
                    <span>&lt;1ms evaluation</span>
                  </div>
                  <span className="text-[#e5e7eb]">·</span>
                  <div className="flex items-center gap-1.5 font-mono">
                    <Check className="size-4 text-[#10b981]" />
                    <span>Zero-dependency SDK</span>
                  </div>
                  <span className="text-[#e5e7eb]">·</span>
                  <div className="flex items-center gap-1.5 font-mono">
                    <Check className="size-4 text-[#10b981]" />
                    <span>SHA-256 bucketing</span>
                  </div>
                </div>
              </div>

              {/* Right Column (~42%): Flint Product Mockup */}
              <div className="w-full max-w-[540px] lg:max-w-none lg:col-span-5 mx-auto">
                <HeroProductMockup />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 3. THE PROBLEM (Light Gray Surface)                               */}
        {/* ================================================================= */}
        <section className="border-b border-[#e5e7eb] bg-[#f8f9fa] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
            <div className="max-w-3xl">
              <span className="caption uppercase tracking-wider text-[#6b7280]">The Release Dilemma</span>
              <h2 className="display-sm mt-2 text-[#111111] sm:text-[36px]">
                Deploying isn&apos;t the hard part.
              </h2>
              <p className="body-md mt-3 text-[#374151]">
                Releasing to 100% of users all at once is. One unhandled edge case can cause a cascading outage across your entire customer base.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-3">
              {[
                {
                  title: "All-or-nothing releases",
                  body: "A git merge ships to 100% of users instantly. You discover performance regressions and database locks under full production traffic.",
                  meta: "100% blast radius",
                },
                {
                  title: "Rollbacks mean redeploys",
                  body: "Reverting a broken feature requires a 15-minute CI/CD pipeline, review approvals, and queue delays instead of a sub-millisecond switch.",
                  meta: "15m mean-time-to-recovery",
                },
                {
                  title: "No safe production test",
                  body: "Staging passes all synthetic tests, but live user state, data distribution, and edge cases behave completely differently in production.",
                  meta: "Synthetic test drift",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-[14px] border border-[#e5e7eb] bg-white p-8 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
                >
                  <span className="inline-block rounded-[6px] border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1 font-mono text-[11px] font-medium text-[#6b7280]">
                    {card.meta}
                  </span>
                  <h3 className="mt-5 text-[17px] font-[600] text-[#111111]">{card.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#374151]">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* ================================================================= */}
        {/* 4. PRODUCT CAPABILITIES (White Surface, Comprehensive Product)    */}
        {/* ================================================================= */}
        <section id="product" className="scroll-mt-20 border-b border-[#e5e7eb] bg-white py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
            <div className="max-w-3xl">
              <span className="caption uppercase tracking-wider text-[#6b7280]">Product Capabilities</span>
              <h2 className="display-sm mt-2 text-[#111111] sm:text-[36px]">
                Everything you need to control production releases.
              </h2>
              <p className="body-md mt-3 text-[#374151]">
                Flint provides the four essential primitives for high-velocity teams to ship safely, test in production, and prevent outages without redeploying.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {/* Pillar 1: Feature Flags */}
              <div className="rounded-[14px] border border-[#e5e7eb] bg-[#f8f9fa] p-7 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:border-[#111111] transition-colors">
                <div className="flex size-11 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                  <Sliders className="size-5" />
                </div>
                <h3 className="mt-5 text-[17px] font-[600] text-[#111111]">Feature Flags</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#374151]">
                  Boolean and multivariate switches evaluated at the edge in &lt;1ms. Decouple code deployment from feature enablement.
                </p>
                <div className="mt-5 inline-block rounded-[6px] border border-[#e5e7eb] bg-white px-3 py-1 font-mono text-[11px] text-[#6b7280]">
                  flint.isEnabled(&quot;key&quot;, user)
                </div>
              </div>

              {/* Pillar 2: Canary Rollouts */}
              <div className="rounded-[14px] border border-[#e5e7eb] bg-[#f8f9fa] p-7 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:border-[#111111] transition-colors">
                <div className="flex size-11 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                  <GitBranch className="size-5" />
                </div>
                <h3 className="mt-5 text-[17px] font-[600] text-[#111111]">Canary Rollouts</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#374151]">
                  Deterministic SHA-256 percentage ramp allocations. Users move monotonically forward and never get reshuffled between cohorts.
                </p>
                <div className="mt-5 inline-block rounded-[6px] border border-[#e5e7eb] bg-white px-3 py-1 font-mono text-[11px] text-[#6b7280]">
                  0% → 10% → 25% → 100%
                </div>
              </div>

              {/* Pillar 3: Targeting Rules */}
              <div className="rounded-[14px] border border-[#e5e7eb] bg-[#f8f9fa] p-7 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:border-[#111111] transition-colors">
                <div className="flex size-11 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                  <Target className="size-5" />
                </div>
                <h3 className="mt-5 text-[17px] font-[600] text-[#111111]">Targeting Rules</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#374151]">
                  Deliver features specifically to internal employees, beta tiers, company email domains, or custom attributes with priority ordering.
                </p>
                <div className="mt-5 inline-block rounded-[6px] border border-[#e5e7eb] bg-white px-3 py-1 font-mono text-[11px] text-[#6b7280]">
                  plan == &quot;enterprise&quot;
                </div>
              </div>

              {/* Pillar 4: Audit & Killswitch */}
              <div className="rounded-[14px] border border-[#e5e7eb] bg-[#f8f9fa] p-7 shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:border-[#111111] transition-colors">
                <div className="flex size-11 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                  <Zap className="size-5" />
                </div>
                <h3 className="mt-5 text-[17px] font-[600] text-[#111111]">Instant Killswitches</h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#374151]">
                  Halt failing releases globally in sub-milliseconds without triggering an emergency hotfix deploy, backed by immutable audit logs.
                </p>
                <div className="mt-5 inline-block rounded-[6px] border border-[#e5e7eb] bg-white px-3 py-1 font-mono text-[11px] text-[#6b7280]">
                  Append-only audit trail
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 5. PROGRESSIVE ROLLOUT SIMULATOR (Light Gray Surface)              */}
        {/* ================================================================= */}
        <section id="rollouts" className="scroll-mt-20 border-b border-[#e5e7eb] bg-[#f8f9fa] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
            <div className="grid items-center gap-14 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="caption uppercase tracking-wider text-[#6b7280]">
                  Deterministic Bucketing
                </span>
                <h2 className="display-sm mt-2 text-[#111111] sm:text-[36px]">
                  Rollouts your users can&apos;t feel.
                </h2>
                <p className="body-md mt-3 text-[#374151]">
                  Flint maps user IDs to a deterministic 0–99 hash ring using SHA-256. Raise the percentage and people only ever move forward — never out of a feature they were already using.
                </p>

                <div className="mt-8 space-y-3.5 font-mono text-[13px] text-[#374151]">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="size-4 shrink-0 text-[#10b981] mt-0.5" />
                    <span>Deterministic SHA-256 bucketing per flag and environment</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="size-4 shrink-0 text-[#10b981] mt-0.5" />
                    <span>Renaming a flag never reshuffles its active users</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="size-4 shrink-0 text-[#10b981] mt-0.5" />
                    <span>Targeting rules override percentages with first-match order</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <InteractiveRolloutSimulator />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. THREE PRIMITIVES (White Surface, Architecture)                */}
        {/* ================================================================= */}
        <section className="border-b border-[#e5e7eb] bg-white py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
            <div id="how-it-works" className="scroll-mt-24 max-w-3xl">
              <span className="caption uppercase tracking-wider text-[#6b7280]">Architecture</span>
              <h2 className="display-sm mt-2 text-[#111111] sm:text-[36px]">
                Simple by design. Three deterministic steps.
              </h2>
              <p className="body-md mt-3 text-[#374151]">
                Flint is engineered around three clean primitives that integrate into any stack without vendor lock-in or heavy runtime overhead.
              </p>
            </div>

            <div className="mt-14 space-y-4">
              {[
                {
                  step: "01",
                  title: "Define a flag",
                  body: "Flags start disabled across all environments. Your application checks a simple boolean at the edge or server.",
                  code: 'const enabled = await flint.isEnabled("new_dashboard", user);',
                },
                {
                  step: "02",
                  title: "Target or ramp",
                  body: "Serve internal employees or beta tiers first, then gradually raise the rollout percentage as telemetry stays healthy.",
                  code: 'plan == "enterprise" -> ON · else 25% deterministic rollout',
                },
                {
                  step: "03",
                  title: "Kill or complete",
                  body: "Every single state change records an immutable audit log. Turn a flag off and production changes instantly in <1ms.",
                  code: 'POST /api/v1/evaluate -> { "enabled": true, "reason": "TARGETING_RULE" }',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="grid gap-6 rounded-[14px] border border-[#e5e7eb] bg-[#f8f9fa] p-7 sm:grid-cols-[auto_1fr_1.3fr] sm:items-center sm:p-8"
                >
                  <span className="flex size-11 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white font-mono text-base font-bold text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-[17px] font-[600] text-[#111111]">{item.title}</h3>
                    <p className="mt-1 text-[14px] leading-[1.6] text-[#374151]">{item.body}</p>
                  </div>
                  <div className="overflow-x-auto rounded-[8px] border border-[#e5e7eb] bg-white p-3.5 font-mono text-[13px] text-[#111111] shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                    <code>{item.code}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 6. DEVELOPER API & CLI (White Surface, Dark Technical Terminal)   */}
        {/* ================================================================= */}
        <section id="developers" className="scroll-mt-20 border-b border-[#e5e7eb] bg-white py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
            <div className="max-w-3xl">
              <span className="caption uppercase tracking-wider text-[#6b7280]">Integration</span>
              <h2 className="display-sm mt-2 text-[#111111] sm:text-[36px]">
                An API built for integration day one.
              </h2>
              <p className="body-md mt-3 text-[#374151]">
                Environment-scoped keys, predictable JSON schemas, rate limits with accurate response headers, and zero-dependency edge SDKs.
              </p>
            </div>

            <div className="mt-12">
              <InteractiveApiTerminal />
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 7. ENTERPRISE & SECURITY (Light Gray Surface)                      */}
        {/* ================================================================= */}
        <section id="security" className="scroll-mt-20 border-b border-[#e5e7eb] bg-[#f8f9fa] py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
            <div className="max-w-3xl">
              <span className="caption uppercase tracking-wider text-[#6b7280]">Security</span>
              <h2 className="display-sm mt-2 text-[#111111] sm:text-[36px]">
                Infrastructure-grade defaults.
              </h2>
              <p className="body-md mt-3 text-[#374151]">
                Engineered for zero trust, high throughput, and strict operational security from the ground up.
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Lock,
                  title: "Hashed credentials",
                  body: "Passwords use Argon2id memory-hard hashing. Sessions are opaque tokens stored only as irreversible hashes.",
                },
                {
                  icon: KeyRound,
                  title: "Scoped API keys",
                  body: "Keys bind to a single environment, shown only once upon creation, and revocable instantly in emergencies.",
                },
                {
                  icon: History,
                  title: "Append-only audit",
                  body: "Every single state change records the actor, target environment, IP context, and immutable before/after diff.",
                },
                {
                  icon: Shield,
                  title: "Server-side RBAC",
                  body: "Owner, Admin, and Member roles are strictly enforced at the database and server boundary, not cosmetically in the UI.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[14px] border border-[#e5e7eb] bg-white p-7 shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
                >
                  <div className="flex size-10 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fa]">
                    <item.icon className="size-4 text-[#111111]" />
                  </div>
                  <h3 className="mt-4 text-[16px] font-[600] text-[#111111]">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#374151]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 8. LIGHT CTA SECTION (Expansive Surface)                          */}
        {/* ================================================================= */}
        <section className="bg-white py-20 sm:py-28">
          <div className="mx-auto w-full max-w-[1600px] px-6 sm:px-10 lg:px-16">
            <div className="rounded-[18px] border border-[#e5e7eb] bg-[#f8f9fa] p-10 text-center sm:p-20 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
              <h2 className="text-3xl font-[600] tracking-[-1px] text-[#111111] sm:text-5xl">
                Stop releasing blind.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-[16px] text-[#374151] sm:text-[17px]">
                Create a project in 30 seconds, flip your first feature flag, and orchestrate rollouts at your team&apos;s own velocity.
              </p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="md" className="h-11 px-8 text-[15px]">
                    Create your free account
                    <ArrowRight className="ml-1.5 size-4" />
                  </Button>
                </Link>
                <Link href="/login">
                  <Button variant="secondary" size="md" className="h-11 px-8 text-[15px]">
                    Sign in to existing project
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Reusable Dark Public Footer */}
      <PublicFooter />
    </div>
  );
}
