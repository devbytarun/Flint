import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";

import { getCurrentUser } from "@/server/auth/current-user";

export default async function PrivacyPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#111111] antialiased">
      <PublicHeader user={user} />

      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-[800px] px-4 sm:px-6">
          <div className="border-b border-[#e5e7eb] pb-6">
            <span className="caption uppercase tracking-wider text-[#6b7280]">Legal &amp; Privacy</span>
            <h1 className="mt-2 text-3xl font-[600] tracking-tight text-[#111111] sm:text-4xl">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs font-mono text-[#6b7280]">
              Last updated: August 2026
            </p>
          </div>

          <div className="mt-8 space-y-8 text-[15px] leading-[1.7] text-[#374151]">
            <section>
              <h2 className="text-lg font-[600] text-[#111111]">1. Overview</h2>
              <p className="mt-2">
                Flint is developer infrastructure for feature flags and canary rollouts. We believe in data minimization: we collect and store only what is technically necessary to authenticate users, evaluate flags, and maintain immutable audit records.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-[600] text-[#111111]">2. Data We Collect and Store</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-[14px]">
                <li>
                  <strong>Account Credentials:</strong> Your email address and cryptographically hashed password. We use Argon2id with unique salts; plaintext passwords are never stored or logged.
                </li>
                <li>
                  <strong>Session Information:</strong> Authenticated sessions use opaque 32-byte tokens stored exclusively as SHA-256 hashes in our database.
                </li>
                <li>
                  <strong>Feature Configurations:</strong> Flag definitions, rollout percentages, targeting rule expressions, environment names, and project workspaces.
                </li>
                <li>
                  <strong>Audit Records:</strong> Whenever a configuration changes, Flint records the acting user&apos;s email, timestamp, IP context, and the JSON diff of the update.
                </li>
                <li>
                  <strong>Evaluation Traffic:</strong> Context targeting keys and attributes sent to <code>/api/v1/evaluate</code> are processed in memory to compute deterministic hashes and are not stored in permanent profile databases.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-[600] text-[#111111]">3. Cookies &amp; Local Storage</h2>
              <p className="mt-2">
                Flint uses only first-party cookies necessary for authentication and session management. These cookies are set with <code>httpOnly</code>, <code>SameSite=Lax</code>, and <code>Secure</code> flags in production. We do not use third-party analytics scripts, cross-site trackers, or advertising pixels.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-[600] text-[#111111]">4. Data Security &amp; Retention</h2>
              <p className="mt-2">
                Data is stored in isolated PostgreSQL databases with encrypted connections (<code>sslmode=require</code>). Audit records are insert-only to maintain regulatory compliance. Account data is retained until you choose to delete your account.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-[600] text-[#111111]">5. Contact</h2>
              <p className="mt-2">
                If you have questions regarding privacy or data handling, open an issue on our GitHub repository or contact our team.
              </p>
            </section>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
