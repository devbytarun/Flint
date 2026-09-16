import { CheckCircle2 } from "lucide-react";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";

interface Milestone {
  version: string;
  date: string;
  title: string;
  description: string;
  changes: string[];
}

const MILESTONES: Milestone[] = [
  {
    version: "v0.3.0",
    date: "August 2026",
    title: "Developer Platform & Audit Trails",
    description:
      "Added the public evaluation API, environment-scoped API tokens with constant-time lookup, and an append-only audit trail.",
    changes: [
      "Public REST API at /api/v1/evaluate supporting batch flag evaluations and context attributes.",
      "Environment-scoped API keys with format flint.<env>.<secret> hashed with SHA-256.",
      "Zero-dependency TypeScript client (sdk/flint.ts) compatible with Node 18+ and edge runtimes.",
      "Append-only audit logs recording actor snapshots, environment, and immutable before/after diffs.",
      "Sliding-window rate limiting on public endpoints with X-RateLimit headers and Retry-After.",
    ],
  },
  {
    version: "v0.2.0",
    date: "July 2026",
    title: "Deterministic Canary Engine & Targeting",
    description:
      "Engineered the SHA-256 hash ring rollout engine and multi-operator rule evaluation engine.",
    changes: [
      "Deterministic SHA-256 bucketing over 10,000 basis points (0.01% resolution).",
      "Sticky rollout assignments: increasing percentages mathematically guarantees existing users remain enabled.",
      "Targeting rules engine with support for EQUALS, IN, ENDS_WITH, and STARTS_WITH operators.",
      "Flag renaming guarantees zero cohort reshuffling by salting with internal UUIDs instead of display keys.",
    ],
  },
  {
    version: "v0.1.0",
    date: "June 2026",
    title: "Core Foundation & Hardened Authentication",
    description:
      "Initial architectural release with PostgreSQL schema, Drizzle ORM, and memory-hard Argon2id authentication.",
    changes: [
      "OWASP-compliant Argon2id password hashing with unique salt and parameter persistence.",
      "Opaque 32-byte session tokens stored exclusively as SHA-256 hashes to mitigate database dump exposure.",
      "Database schema modeling users, sessions, workspaces, projects, environments, flags, and rules.",
      "Strict Server Action authentication and role-based authorization gates.",
    ],
  },
];

import { getCurrentUser } from "@/server/auth/current-user";

export default async function ChangelogPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#111111] antialiased">
      <PublicHeader user={user} activeSection="changelog" />

      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          {/* Header */}
          <div className="text-left">
            <span className="caption uppercase tracking-wider text-[#6b7280]">Release History</span>
            <h1 className="mt-2 text-4xl font-[600] tracking-[-1.5px] text-[#111111] sm:text-5xl">
              Product Changelog
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#374151]">
              A chronological log of all engineering milestones, architectural improvements, and feature releases in Flint.
            </p>
          </div>

          {/* Timeline */}
          <div className="mt-14 space-y-12 border-l border-[#e5e7eb] pl-6 sm:pl-8">
            {MILESTONES.map((item) => (
              <div key={item.version} className="relative">
                {/* Timeline Dot */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 flex size-4 items-center justify-center rounded-full border-2 border-white bg-[#111111]" />

                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs font-bold rounded bg-[#111111] px-2.5 py-0.5 text-white">
                      {item.version}
                    </span>
                    <span className="font-mono text-[12px] text-[#6b7280]">{item.date}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-[600] text-[#111111]">{item.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-[1.5] text-[#374151]">
                    {item.description}
                  </p>

                  <div className="mt-4 rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-5">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6b7280]">
                      Key Enhancements
                    </h4>
                    <ul className="mt-3 space-y-2 text-[13px] text-[#374151]">
                      {item.changes.map((change, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="size-4 shrink-0 text-[#10b981] mt-0.5" />
                          <span>{change}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
