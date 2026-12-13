import { CheckCircle2 } from "lucide-react";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { getCurrentUser } from "@/server/auth/current-user";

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
      "Sticky rollout assignments: increasing percentages guarantees active cohorts stay enabled.",
      "Targeting rules engine with EQUALS, IN, NOT_IN, EXISTS, ENDS_WITH, and STARTS_WITH operators.",
      "Flag renaming preserves user cohorts by salting with internal UUIDs instead of display keys.",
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
      "Opaque 32-byte session tokens stored exclusively as SHA-256 hashes.",
      "Database schema modeling users, sessions, projects, environments, flags, and rules.",
      "Strict Server Action authentication and role-based authorization gates.",
    ],
  },
];

export default async function ChangelogPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#091124] antialiased">
      <PublicHeader user={user} activeSection="changelog" />

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <div className="border-b border-[#DCE4EF] pb-8">
            <h1 className="display-lg text-[#091124]">Changelog</h1>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#334155]">
              Engineering milestones, evaluation engine upgrades, and security releases in Flint.
            </p>
          </div>

          <div className="mt-12 space-y-10 border-l border-[#DCE4EF] pl-6 sm:pl-8">
            {MILESTONES.map((item) => (
              <div key={item.version} className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -left-[31px] sm:-left-[39px] top-1.5 size-3.5 rounded-full border-2 border-white bg-[#1447E6]"
                />

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-[5px] bg-[#091124] px-2.5 py-0.5 font-mono text-xs font-semibold text-white">
                    {item.version}
                  </span>
                  <span className="font-mono text-[12px] text-[#64748b]">{item.date}</span>
                </div>

                <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#091124]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#475569]">
                  {item.description}
                </p>

                <div className="mt-4 rounded-[10px] border border-[#DCE4EF] bg-[#F7F9FC] p-5">
                  <ul className="space-y-2 text-[13.5px] text-[#334155]">
                    {item.changes.map((change, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0 text-[#059669]"
                          aria-hidden="true"
                        />
                        <span>{change}</span>
                      </li>
                    ))}
                  </ul>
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
