"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import {
  Check,
  ChevronRight,
  Copy,
  Menu,
  X,
} from "lucide-react";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { Button } from "@/components/ui/button";

type DocSection =
  | "introduction"
  | "quickstart"
  | "concepts"
  | "targeting"
  | "rollouts"
  | "sdk"
  | "api"
  | "security";

interface DocsViewerProps {
  user?: { id: string; name: string; email: string } | null;
}

export function DocsViewer({ user }: DocsViewerProps) {
  const [activeSection, setActiveSection] = useState<DocSection>("introduction");
  const [copiedSnippet, setCopiedSnippet] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "").toLowerCase();
      if (!hash) return;
      if (hash === "api-reference" || hash === "api") {
        setActiveSection("api");
      } else if (
        [
          "introduction",
          "quickstart",
          "concepts",
          "targeting",
          "rollouts",
          "sdk",
          "security",
        ].includes(hash)
      ) {
        setActiveSection(hash as DocSection);
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSnippet(id);
    setTimeout(() => setCopiedSnippet(null), 2000);
  };

  const navItems: Array<{ id: DocSection; label: string; group: string }> = [
    { id: "introduction", label: "Introduction", group: "Getting Started" },
    { id: "quickstart", label: "Quickstart (5 mins)", group: "Getting Started" },
    { id: "concepts", label: "Projects & Environments", group: "Core Concepts" },
    { id: "targeting", label: "Targeting Rules", group: "Core Concepts" },
    { id: "rollouts", label: "Deterministic Rollouts", group: "Core Concepts" },
    { id: "sdk", label: "TypeScript SDK", group: "Developer Platform" },
    { id: "api", label: "REST API Reference", group: "Developer Platform" },
    { id: "security", label: "Security & Hardening", group: "Infrastructure" },
  ];

  return (
    <div className="min-h-svh bg-white text-[#091124] antialiased">
      {/* Auth-aware Header */}
      <PublicHeader user={user} activeSection="docs" />

      {/* Docs Layout */}
      <div className="w-full px-6 sm:px-8 lg:px-12">
        {/* Mobile Sidebar Toggle Button */}
        <div className="flex w-full items-center justify-between border-b border-[#e5e7eb] py-3 lg:hidden">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
            Documentation Menu
          </span>
          <button
            type="button"
            onClick={() => setMobileNavOpen(!mobileNavOpen)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#e5e7eb] bg-[#f8f9fa] px-3 py-1.5 text-xs font-medium text-[#111111]"
          >
            {mobileNavOpen ? <X className="size-4" /> : <Menu className="size-4" />}
            <span>{mobileNavOpen ? "Close" : "Navigate Docs"}</span>
          </button>
        </div>

        <div className="flex min-h-[calc(100vh-3.5rem)]">
          {/* Mobile Backdrop */}
          {mobileNavOpen && (
            <div
              className="fixed inset-0 z-30 bg-black/20 backdrop-blur-xs lg:hidden"
              onClick={() => setMobileNavOpen(false)}
            />
          )}

          {/* Desktop Sidebar */}
          <aside
            className={`fixed inset-y-0 left-0 z-40 w-64 shrink-0 transform border-r border-[#e5e7eb] bg-white transition-transform lg:static lg:block lg:w-64 lg:translate-x-0 ${
              mobileNavOpen ? "translate-x-0 p-6" : "-translate-x-full"
            }`}
          >
            <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto py-8 pr-6 pl-0 space-y-6">
              {["Getting Started", "Core Concepts", "Developer Platform", "Infrastructure"].map(
                (group) => {
                  const items = navItems.filter((item) => item.group === group);
                  return (
                    <div key={group}>
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                        {group}
                      </h4>
                      <ul className="mt-2.5 space-y-1">
                        {items.map((item) => (
                          <li key={item.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setActiveSection(item.id);
                                window.history.pushState(null, "", `#${item.id}`);
                                setMobileNavOpen(false);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                              className={`flex w-full items-center justify-between rounded-[7px] px-3 py-1.5 text-left text-[13px] transition-colors ${
                                activeSection === item.id
                                  ? "bg-[#1447E6] font-semibold text-white shadow-xs"
                                  : "text-[#334155] hover:bg-[#F7F9FC] hover:text-[#091124]"
                              }`}
                            >
                              <span>{item.label}</span>
                              {activeSection === item.id && <ChevronRight className="size-3.5" />}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                }
              )}

              <div className="rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fa] p-4 text-xs">
                <span className="font-semibold text-[#111111]">
                  {user ? "Manage your environments" : "Ready to integrate?"}
                </span>
                <p className="mt-1 text-[#6b7280]">
                  {user
                    ? "Generate scoped API keys from your project workspace."
                    : "Create an environment and generate a scoped API key."}
                </p>
                <Link href={user ? "/projects" : "/register"} className="mt-3 block">
                  <Button size="sm" className="w-full">
                    {user ? "View Projects" : "Get API Keys"}
                  </Button>
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main id="main-content" className="flex-1 min-w-0 py-8 px-4 sm:px-8 lg:px-12 max-w-4xl">
            {/* Breadcrumb */}
            <div className="mb-6 flex items-center gap-2 font-mono text-[12px] text-[#6b7280]">
              <Link href="/" className="hover:text-[#111111]">
                Flint
              </Link>
              <span>/</span>
              <span className="hover:text-[#111111]">Docs</span>
              <span>/</span>
              <span className="font-semibold text-[#111111] capitalize">{activeSection}</span>
            </div>

            {/* SECTION 1: INTRODUCTION */}
            {activeSection === "introduction" && (
              <article className="mt-6 space-y-6">
                <h1 className="text-3xl font-[600] tracking-[-1px] text-[#111111] sm:text-4xl">
                  Introduction to Flint
                </h1>
                <p className="text-[16px] leading-[1.6] text-[#374151]">
                  Flint is a developer-first feature management and progressive canary rollout engine. It allows engineering teams to ship dark, ramp traffic gradually to specific user cohorts, and flip killswitches in under 1 millisecond without waiting for build pipelines or redeploying services.
                </p>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4">
                    <span className="font-mono text-[12px] font-bold text-[#111111]">01. Deterministic</span>
                    <p className="mt-1.5 text-[13px] text-[#6b7280]">
                      SHA-256 hash ring allocates users stickily. Users never fall out of a feature when ramping.
                    </p>
                  </div>
                  <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4">
                    <span className="font-mono text-[12px] font-bold text-[#111111]">02. Zero-Dependency</span>
                    <p className="mt-1.5 text-[13px] text-[#6b7280]">
                      The official TypeScript client is a lightweight fetch wrapper with no external dependencies.
                    </p>
                  </div>
                  <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4">
                    <span className="font-mono text-[12px] font-bold text-[#111111]">03. Audit-Hardened</span>
                    <p className="mt-1.5 text-[13px] text-[#6b7280]">
                      Every single state mutation creates an immutable before/after diff for enterprise compliance.
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#e5e7eb] pt-6">
                  <h3 className="text-lg font-[600] text-[#111111]">Evaluation Flow Architecture</h3>
                  <p className="mt-2 text-[14px] text-[#374151]">
                    When your application evaluates a flag, Flint evaluates rules in strict sequence:
                  </p>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-[14px] text-[#374151]">
                    <li><strong>Global Enable Switch:</strong> If the flag is turned OFF in the target environment, it returns <code>false</code> immediately.</li>
                    <li><strong>Targeting Rules (First match wins):</strong> Rules inspect context attributes (e.g. <code>plan IN [&apos;pro&apos;, &apos;enterprise&apos;]</code>) to return instant overrides.</li>
                    <li><strong>Progressive Rollout:</strong> If no targeting rule matches, Flint computes <code>SHA-256(envId + flagId + targetingKey) % 10000</code> to determine if the user falls inside the active basis-point bucket.</li>
                    <li><strong>Fallback:</strong> Unauthenticated or keyless requests receive the safe environment default.</li>
                  </ol>
                </div>
              </article>
            )}

            {/* SECTION 2: QUICKSTART */}
            {activeSection === "quickstart" && (
              <article className="mt-6 space-y-6">
                <h1 className="text-3xl font-[600] tracking-[-1px] text-[#111111] sm:text-4xl">
                  Quickstart Guide
                </h1>
                <p className="text-[16px] leading-[1.6] text-[#374151]">
                  Get feature flags running in your application in less than 5 minutes.
                </p>

                <div className="space-y-6">
                  {/* Step 1 */}
                  <div className="rounded-[12px] border border-[#e5e7eb] p-5">
                    <span className="font-mono text-xs font-bold text-[#3b82f6]">STEP 1</span>
                    <h3 className="mt-1 text-base font-[600] text-[#111111]">Create a Project &amp; Environment</h3>
                    <p className="mt-1 text-[13px] text-[#6b7280]">
                      Sign in to your Flint dashboard, create a workspace project (e.g. <code>api-gateway</code>), and select an environment (<code>production</code> or <code>staging</code>).
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="rounded-[12px] border border-[#e5e7eb] p-5">
                    <span className="font-mono text-xs font-bold text-[#3b82f6]">STEP 2</span>
                    <h3 className="mt-1 text-base font-[600] text-[#111111]">Generate an Environment API Key</h3>
                    <p className="mt-1 text-[13px] text-[#6b7280]">
                      Navigate to <strong>API Keys</strong> and create a scoped key. Keys follow the format <code>flint.&lt;env&gt;.&lt;secret&gt;</code> and are displayed only once.
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="rounded-[12px] border border-[#e5e7eb] p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono text-xs font-bold text-[#3b82f6]">STEP 3</span>
                        <h3 className="mt-1 text-base font-[600] text-[#111111]">Evaluate in TypeScript</h3>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          copyToClipboard(
                            `import { FlintClient } from "./sdk/flint";

const flint = new FlintClient({
  baseUrl: "https://your-flint-domain.com",
  apiKey: process.env.FLINT_API_KEY!,
});

const result = await flint.evaluate(["new_checkout"], {
  targetingKey: "usr_1029",
  attributes: { plan: "pro" },
});

if (result.new_checkout.enabled) {
  // Render new checkout flow
}`,
                            "quickstart-code"
                          )
                        }
                        className="flex items-center gap-1 rounded-[6px] border border-[#e5e7eb] bg-[#f8f9fa] px-2.5 py-1 font-mono text-[11px] text-[#374151] hover:bg-white"
                      >
                        {copiedSnippet === "quickstart-code" ? <Check className="size-3 text-[#10b981]" /> : <Copy className="size-3" />}
                        <span>{copiedSnippet === "quickstart-code" ? "Copied" : "Copy"}</span>
                      </button>
                    </div>

                    <div className="mt-3 overflow-x-auto rounded-[8px] border border-[#2a2a31] bg-[#101010] p-4 font-mono text-xs text-[#a1a1aa]">
                      <pre className="text-white/90">
                        <code>{`import { FlintClient } from "./sdk/flint";

const flint = new FlintClient({
  baseUrl: "https://your-flint-domain.com",
  apiKey: process.env.FLINT_API_KEY!,
});

const result = await flint.evaluate(["new_checkout"], {
  targetingKey: "usr_1029",
  attributes: { plan: "pro" },
});

if (result.new_checkout.enabled) {
  // Render new checkout flow
}`}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* SECTION 3: CONCEPTS */}
            {activeSection === "concepts" && (
              <article className="mt-6 space-y-6">
                <h1 className="text-3xl font-[600] tracking-[-1px] text-[#111111] sm:text-4xl">
                  Projects &amp; Environments
                </h1>
                <p className="text-[16px] leading-[1.6] text-[#374151]">
                  Flint models your application hierarchy strictly to prevent cross-environment pollution and credential leaks.
                </p>

                <div className="space-y-4">
                  <div className="rounded-[10px] border border-[#e5e7eb] bg-white p-5">
                    <h3 className="text-base font-[600] text-[#111111]">1. Workspace Projects</h3>
                    <p className="mt-1 text-[13px] text-[#374151]">
                      A project represents a distinct service or repository (e.g. <code>web-app</code>, <code>billing-service</code>). Projects contain flags, environments, and audit logs. Projects are archived rather than hard-deleted to preserve compliance history.
                    </p>
                  </div>

                  <div className="rounded-[10px] border border-[#e5e7eb] bg-white p-5">
                    <h3 className="text-base font-[600] text-[#111111]">2. Environment Isolation</h3>
                    <p className="mt-1 text-[13px] text-[#374151]">
                      Each project has isolated environments (e.g. <code>production</code>, <code>staging</code>, <code>development</code>). API keys are bound to a single environment ID in database queries, preventing accidental test triggers in production.
                    </p>
                  </div>

                  <div className="rounded-[10px] border border-[#e5e7eb] bg-white p-5">
                    <h3 className="text-base font-[600] text-[#111111]">3. Immutable Audit Trail</h3>
                    <p className="mt-1 text-[13px] text-[#374151]">
                      Every flag configuration edit, rollout change, and API key creation writes an append-only row storing the actor identity, environment, timestamp, and JSON diff.
                    </p>
                  </div>
                </div>
              </article>
            )}

            {/* SECTION 4: TARGETING */}
            {activeSection === "targeting" && (
              <article className="mt-6 space-y-6">
                <h1 className="text-3xl font-[600] tracking-[-1px] text-[#111111] sm:text-4xl">
                  Targeting Rules Engine
                </h1>
                <p className="text-[16px] leading-[1.6] text-[#374151]">
                  Targeting rules override progressive rollouts by evaluating custom user context attributes in priority order (first match wins).
                </p>

                <div className="rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-5">
                  <h3 className="text-sm font-[600] text-[#111111]">Supported Rule Operators</h3>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2 text-xs">
                    <div className="rounded-[6px] border border-[#e5e7eb] bg-white p-3 font-mono">
                      <span className="font-bold text-[#111111]">EQUALS</span>
                      <p className="text-[#6b7280] mt-1 font-sans">Exact string match (e.g. country == &apos;US&apos;)</p>
                    </div>
                    <div className="rounded-[6px] border border-[#e5e7eb] bg-white p-3 font-mono">
                      <span className="font-bold text-[#111111]">IN</span>
                      <p className="text-[#6b7280] mt-1 font-sans">Array membership (e.g. plan IN [&apos;pro&apos;, &apos;enterprise&apos;])</p>
                    </div>
                    <div className="rounded-[6px] border border-[#e5e7eb] bg-white p-3 font-mono">
                      <span className="font-bold text-[#111111]">ENDS_WITH</span>
                      <p className="text-[#6b7280] mt-1 font-sans">Suffix check (e.g. email ENDS_WITH &apos;@company.com&apos;)</p>
                    </div>
                    <div className="rounded-[6px] border border-[#e5e7eb] bg-white p-3 font-mono">
                      <span className="font-bold text-[#111111]">STARTS_WITH</span>
                      <p className="text-[#6b7280] mt-1 font-sans">Prefix check (e.g. beta_tag STARTS_WITH &apos;v2_&apos;)</p>
                    </div>
                  </div>
                </div>
              </article>
            )}

            {/* SECTION 5: ROLLOUTS */}
            {activeSection === "rollouts" && (
              <article className="mt-6 space-y-6">
                <h1 className="text-3xl font-[600] tracking-[-1px] text-[#111111] sm:text-4xl">
                  Deterministic SHA-256 Rollouts
                </h1>
                <p className="text-[16px] leading-[1.6] text-[#374151]">
                  Flint avoids random dice-rolling (<code>Math.random() &lt; 0.25</code>) which flips user states between page reloads. Instead, Flint employs a mathematically deterministic hash ring.
                </p>

                <div className="rounded-[12px] border border-[#2a2a31] bg-[#101010] p-5 font-mono text-xs text-[#a1a1aa]">
                  <p className="text-white/80 font-bold mb-2">{"// Flint Bucketing Algorithm (lib/evaluation/bucketing.ts)"}</p>
                  <code>{`digest  = SHA-256("env:" + envId + ":flag:" + flagId + ":key:" + targetingKey)
bucket  = first_4_bytes_uint32(digest) % 10000    // 0 to 9999 basis points
enabled = bucket < rolloutBasisPoints`}</code>
                </div>

                <div className="space-y-3 text-[14px] text-[#374151]">
                  <h3 className="text-base font-[600] text-[#111111]">Mathematical Guarantees:</h3>
                  <ul className="list-disc space-y-1.5 pl-5 text-[13px]">
                    <li><strong>Monotonic Scaling:</strong> Increasing the rollout percentage only ever *adds* user buckets. A user who saw the feature at 25% is mathematically guaranteed to stay in at 50%.</li>
                    <li><strong>Independence:</strong> Renaming a flag key does not rehash users because the internal UUID <code>flagId</code> is used as the salt ingredient.</li>
                    <li><strong>Environment Segregation:</strong> Staging and Production cohorts are salted differently so you can test canaries in staging independently.</li>
                  </ul>
                </div>
              </article>
            )}

            {/* SECTION 6: SDK */}
            {activeSection === "sdk" && (
              <article className="mt-6 space-y-6">
                <h1 className="text-3xl font-[600] tracking-[-1px] text-[#111111] sm:text-4xl">
                  TypeScript SDK Reference
                </h1>
                <p className="text-[16px] leading-[1.6] text-[#374151]">
                  The official Flint client (<code>sdk/flint.ts</code>) is a standalone, zero-dependency library compatible with Node.js 18+, Next.js Edge Runtime, Cloudflare Workers, and Bun.
                </p>

                <div className="overflow-x-auto rounded-[12px] border border-[#2a2a31] bg-[#101010] p-5 font-mono text-xs text-[#a1a1aa]">
                  <pre className="text-white/90">
                    <code>{`export class FlintClient {
  constructor(options: {
    baseUrl: string;         // e.g. "https://flint.example.com"
    apiKey: string;          // flint.<env>.<secret>
    timeoutMs?: number;      // default: 5000ms
    onError?: "throw" | "disabled"; // default: "throw"
  });

  /** Evaluate specific flags with context */
  evaluate(flagKeys: string[], context?: EvaluationContext): Promise<Evaluations>;

  /** Evaluate every flag in the environment */
  evaluateAll(context?: EvaluationContext): Promise<Evaluations>;

  /** List metadata for all flags in the authenticated environment */
  listFlags(): Promise<Array<{ key: string; name: string; description: string | null }>>;
}`}</code>
                  </pre>
                </div>
              </article>
            )}

            {/* SECTION 7: API */}
            {activeSection === "api" && (
              <article className="mt-6 space-y-6">
                <h1 className="text-3xl font-[600] tracking-[-1px] text-[#111111] sm:text-4xl">
                  REST API Reference
                </h1>
                <p className="text-[16px] leading-[1.6] text-[#374151]">
                  Evaluate feature flags directly over HTTP using standard JSON payloads.
                </p>

                <div className="space-y-6">
                  {/* Endpoint 1 */}
                  <div className="rounded-[12px] border border-[#e5e7eb] p-5">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#111111] px-2 py-0.5 font-mono text-xs font-bold text-white">POST</span>
                      <span className="font-mono text-sm font-semibold text-[#111111]">/api/v1/evaluate</span>
                    </div>
                    <p className="mt-2 text-xs text-[#6b7280]">
                      Evaluates one or more flags against a user context in &lt;1ms.
                    </p>

                    <div className="mt-3 overflow-x-auto rounded-[8px] border border-[#2a2a31] bg-[#101010] p-4 font-mono text-xs text-white">
                      <pre>
                        <code>{`curl -X POST https://api.flint.dev/api/v1/evaluate \\
  -H "Authorization: Bearer flint.production.xxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "flagKeys": ["new_checkout", "beta_analytics"],
    "context": {
      "targetingKey": "usr_9921",
      "attributes": { "plan": "pro" }
    }
  }'`}</code>
                      </pre>
                    </div>
                  </div>

                  {/* Endpoint 2 */}
                  <div className="rounded-[12px] border border-[#e5e7eb] p-5">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#f8f9fa] border border-[#e5e7eb] px-2 py-0.5 font-mono text-xs font-bold text-[#111111]">GET</span>
                      <span className="font-mono text-sm font-semibold text-[#111111]">/api/v1/flags</span>
                    </div>
                    <p className="mt-2 text-xs text-[#6b7280]">
                      Lists active flag keys and metadata for the authenticated environment.
                    </p>
                  </div>
                </div>
              </article>
            )}

            {/* SECTION 8: SECURITY */}
            {activeSection === "security" && (
              <article className="mt-6 space-y-6">
                <h1 className="text-3xl font-[600] tracking-[-1px] text-[#111111] sm:text-4xl">
                  Security &amp; Hardening
                </h1>
                <p className="text-[16px] leading-[1.6] text-[#374151]">
                  Flint implements strict defense-in-depth protocols across authentication, rate limiting, and SQL parameterization.
                </p>

                <div className="space-y-4">
                  <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4">
                    <span className="font-mono text-xs font-bold text-[#111111]">1. Argon2id Password Hashing</span>
                    <p className="mt-1 text-xs text-[#6b7280]">
                      OWASP recommended memory-hard configuration resisting GPU/ASIC brute-force attacks.
                    </p>
                  </div>
                  <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4">
                    <span className="font-mono text-xs font-bold text-[#111111]">2. Constant-Time API Key Lookup</span>
                    <p className="mt-1 text-xs text-[#6b7280]">
                      Secrets are hashed with SHA-256 and compared using constant-time <code>crypto.timingSafeEqual</code> to prevent side-channel timing leaks.
                    </p>
                  </div>
                  <div className="rounded-[10px] border border-[#e5e7eb] bg-[#f8f9fa] p-4">
                    <span className="font-mono text-xs font-bold text-[#111111]">3. Sliding Window Rate Limiting</span>
                    <p className="mt-1 text-xs text-[#6b7280]">
                      120 requests/minute per key on the evaluation API with standard <code>X-RateLimit-*</code> and <code>Retry-After</code> headers.
                    </p>
                  </div>
                </div>
              </article>
            )}
          </main>
        </div>
      </div>

      {!user && <PublicFooter />}
    </div>
  );
}
