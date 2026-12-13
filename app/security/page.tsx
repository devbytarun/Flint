import { Check } from "lucide-react";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { getCurrentUser } from "@/server/auth/current-user";

const SECURITY_PILLARS = [
  {
    code: "01",
    title: "Authentication & password hashing",
    items: [
      {
        label: "Argon2id hashing",
        detail: "Memory-hard OWASP parameters with unique cryptographic salts per user.",
      },
      {
        label: "Opaque session tokens",
        detail: "32-byte random values persisted solely as SHA-256 digests so database dumps cannot replay sessions.",
      },
      {
        label: "Hardened cookies",
        detail: "Scoped with httpOnly, SameSite=Lax, and Secure in production.",
      },
    ],
  },
  {
    code: "02",
    title: "Environment-scoped API keys",
    items: [
      {
        label: "Single presentation",
        detail: "Tokens (flint.<env>.<secret>) display once at creation and are never stored in plaintext.",
      },
      {
        label: "Constant-time verification",
        detail: "Key digests verify via crypto.timingSafeEqual to prevent side-channel leaks.",
      },
      {
        label: "Strict environment isolation",
        detail: "Every API token binds to one environment ID at query time.",
      },
    ],
  },
  {
    code: "03",
    title: "Server-side RBAC & anti-oracle responses",
    items: [
      {
        label: "Action-level re-authentication",
        detail: "Every Server Action checks session state and Owner/Admin/Member membership in SQL joins.",
      },
      {
        label: "Zero existence oracles",
        detail: "Unauthorized cross-project requests return generic 404 responses rather than 403.",
      },
    ],
  },
  {
    code: "04",
    title: "Input validation & append-only audit trail",
    items: [
      {
        label: "Zod schema parsing",
        detail: "All Server Action payloads and /api/v1 bodies validate against shared strict schemas.",
      },
      {
        label: "Parameterized SQL & insert-only logs",
        detail: "Drizzle ORM queries prevent SQL injection; audit_logs expose zero update or delete operations.",
      },
    ],
  },
];

export default async function SecurityPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#091124] antialiased">
      <PublicHeader user={user} activeSection="security" />

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8">
          <div className="border-b border-[#DCE4EF] pb-10">
            <h1 className="display-lg text-[#091124]">Security architecture</h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-[1.6] text-[#334155]">
              Every layer of Flint enforces defense-in-depth defaults: correctness first, security second, maintainability third.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#DCE4EF] rounded-[12px] border border-[#DCE4EF] bg-white">
            {SECURITY_PILLARS.map((pillar) => (
              <div key={pillar.code} className="p-6 sm:p-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[13px] font-semibold text-[#1447E6]">
                    {pillar.code}
                  </span>
                  <h2 className="text-xl font-semibold tracking-tight text-[#091124]">
                    {pillar.title}
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5 text-[14px] leading-[1.6] text-[#334155]">
                  {pillar.items.map((item) => (
                    <li key={item.label} className="flex items-start gap-2.5">
                      <Check className="mt-1 size-4 shrink-0 text-[#059669]" aria-hidden="true" />
                      <span>
                        <strong className="font-semibold text-[#091124]">{item.label}:</strong>{" "}
                        {item.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] p-7">
            <h2 className="text-lg font-semibold text-[#091124]">
              Operator production checklist
            </h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-[14px] text-[#334155]">
              <li>Terminate TLS/HTTPS across all public endpoints and reverse proxies.</li>
              <li>
                Require encrypted PostgreSQL transport via{" "}
                <code className="font-mono text-[13px]">sslmode=require</code>.
              </li>
              <li>Back rate limiters with Redis for multi-instance horizontal deployments.</li>
              <li>
                Optionally revoke <code className="font-mono text-[13px]">UPDATE</code> and{" "}
                <code className="font-mono text-[13px]">DELETE</code> grants on{" "}
                <code className="font-mono text-[13px]">audit_logs</code> at the database role level.
              </li>
            </ol>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
