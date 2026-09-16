import {
  Check,
  FileCode,
  KeyRound,
  Lock,
  Server,
  ShieldCheck,
} from "lucide-react";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";

import { getCurrentUser } from "@/server/auth/current-user";

export default async function SecurityPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#111111] antialiased">
      <PublicHeader user={user} activeSection="security" />

      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
          {/* Header */}
          <div>
            <span className="caption uppercase tracking-wider text-[#6b7280]">
              Infrastructure Hardening
            </span>
            <h1 className="mt-2 text-4xl font-[600] tracking-[-1.5px] text-[#111111] sm:text-5xl">
              Security Architecture
            </h1>
            <p className="mt-4 text-[16px] leading-[1.6] text-[#374151]">
              Flint is designed with a core engineering hierarchy: <span className="font-semibold text-[#111111]">correctness &gt; security &gt; maintainability</span>. Every layer of the platform implements defense-in-depth protocols to safeguard production release controls.
            </p>
          </div>

          {/* Security Architecture Grid */}
          <div className="mt-12 space-y-8">
            {/* 1. Authentication */}
            <div className="rounded-[14px] border border-[#e5e7eb] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fa]">
                  <Lock className="size-4 text-[#111111]" />
                </div>
                <h3 className="text-xl font-[600] text-[#111111]">1. Authentication &amp; Password Hashing</h3>
              </div>
              <ul className="mt-4 space-y-2 text-[14px] leading-[1.6] text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>Argon2id Password Hashing:</strong> Configured with OWASP-recommended parameters. Encoded hashes include per-user cryptographic salts and cost factors to resist hardware-accelerated dictionary attacks.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>Opaque Session Tokens:</strong> Sessions are generated as 32-byte cryptographically secure random values. Only their SHA-256 hashes are persisted in the database; database backups cannot be replayed as sessions.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>Cookie Hardening:</strong> Session cookies use <code>httpOnly</code>, <code>SameSite=Lax</code>, and <code>Secure</code> flags, scoped strictly to the application path.</span>
                </li>
              </ul>
            </div>

            {/* 2. API Keys & Constant-Time Lookup */}
            <div className="rounded-[14px] border border-[#e5e7eb] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fa]">
                  <KeyRound className="size-4 text-[#111111]" />
                </div>
                <h3 className="text-xl font-[600] text-[#111111]">2. Scoped API Keys &amp; Secret Storage</h3>
              </div>
              <ul className="mt-4 space-y-2 text-[14px] leading-[1.6] text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>Single Presentation:</strong> Full API tokens (format <code>flint.&lt;env&gt;.&lt;secret&gt;</code>) are displayed exactly once at creation and never stored in plaintext.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>Constant-Time Verification:</strong> Key hashes are verified using <code>crypto.timingSafeEqual</code> to prevent side-channel timing attacks from leaking secret bytes.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>Environment Binding:</strong> Every API key strictly embeds its environment ID into database queries to guarantee zero cross-environment contamination.</span>
                </li>
              </ul>
            </div>

            {/* 3. Authorization & Multi-Tenancy */}
            <div className="rounded-[14px] border border-[#e5e7eb] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fa]">
                  <ShieldCheck className="size-4 text-[#111111]" />
                </div>
                <h3 className="text-xl font-[600] text-[#111111]">3. Server-Side RBAC &amp; Anti-Oracle Probing</h3>
              </div>
              <ul className="mt-4 space-y-2 text-[14px] leading-[1.6] text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>Server Action Re-Authentication:</strong> Every Server Action independently verifies session state and membership roles (Owner, Admin, Member), preventing direct POST bypasses.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>No Existence Oracles:</strong> Cross-project access attempts return a generic <code>404 Not Found</code> rather than <code>403 Forbidden</code> to prevent resource enumeration.</span>
                </li>
              </ul>
            </div>

            {/* 4. Input Sanitization & SQL Safety */}
            <div className="rounded-[14px] border border-[#e5e7eb] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fa]">
                  <FileCode className="size-4 text-[#111111]" />
                </div>
                <h3 className="text-xl font-[600] text-[#111111]">4. Input Validation &amp; SQL Parameterization</h3>
              </div>
              <ul className="mt-4 space-y-2 text-[14px] leading-[1.6] text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>Zod Boundary Schemas:</strong> All HTTP request bodies and Server Action inputs are strictly parsed against Zod schemas.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-[#10b981] shrink-0 mt-1" />
                  <span><strong>100% Parameterized SQL:</strong> Database queries utilize Drizzle ORM and tagged postgres.js templates without string concatenation, eliminating SQL injection.</span>
                </li>
              </ul>
            </div>

            {/* 5. Append-Only Audit Integrity */}
            <div className="rounded-[14px] border border-[#e5e7eb] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-[#f8f9fa]">
                  <Server className="size-4 text-[#111111]" />
                </div>
                <h3 className="text-xl font-[600] text-[#111111]">5. Append-Only Audit Trail</h3>
              </div>
              <p className="mt-3 text-[14px] text-[#374151]">
                Audit log rows are insert-only in application code. No update or delete methods exist for audit logs. When users or projects are removed, historical records preserve snapshotted actor identifiers so compliance attribution remains permanently intact.
              </p>
            </div>
          </div>

          {/* Operator Hardening Checklist */}
          <div className="mt-12 rounded-[14px] border border-[#e5e7eb] bg-[#f8f9fa] p-8">
            <h3 className="text-lg font-[600] text-[#111111]">Production Hardening Checklist for Operators</h3>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-[14px] text-[#374151]">
              <li>Enforce TLS/HTTPS on all public endpoints and reverse proxies.</li>
              <li>Configure database connections with <code>sslmode=require</code>.</li>
              <li>For multi-instance deployments, back rate limiters with Redis using the abstracted backend contract.</li>
              <li>Optionally revoke <code>UPDATE</code> and <code>DELETE</code> permissions on the <code>audit_logs</code> table at the PostgreSQL role level.</li>
            </ol>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
