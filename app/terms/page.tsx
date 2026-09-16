import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";

import { getCurrentUser } from "@/server/auth/current-user";

export default async function TermsPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#111111] antialiased">
      <PublicHeader user={user} />

      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-[800px] px-4 sm:px-6">
          <div className="border-b border-[#e5e7eb] pb-6">
            <span className="caption uppercase tracking-wider text-[#6b7280]">Legal &amp; Terms</span>
            <h1 className="mt-2 text-3xl font-[600] tracking-tight text-[#111111] sm:text-4xl">
              Terms of Service
            </h1>
            <p className="mt-2 text-xs font-mono text-[#6b7280]">
              Last updated: August 2026
            </p>
          </div>

          <div className="mt-8 space-y-8 text-[15px] leading-[1.7] text-[#374151]">
            <section>
              <h2 className="text-lg font-[600] text-[#111111]">1. Agreement to Terms</h2>
              <p className="mt-2">
                By accessing or using Flint, you agree to be bound by these Terms of Service. Flint provides developer infrastructure for feature flags, canary rollouts, and runtime evaluation controls.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-[600] text-[#111111]">2. Account Security &amp; API Keys</h2>
              <p className="mt-2">
                You are responsible for maintaining the confidentiality of your account credentials and environment API keys (<code>flint.&lt;env&gt;.&lt;secret&gt;</code>). Any actions performed using your authenticated session or API key are your responsibility. If you suspect an API key has leaked, revoke it immediately via the dashboard.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-[600] text-[#111111]">3. Acceptable Use &amp; Rate Limits</h2>
              <p className="mt-2">
                You agree not to use Flint for any unlawful purpose, to attempt to bypass rate limits (120 requests/min per key), or to launch denial-of-service attacks against our API infrastructure. Automated evaluation calls must comply with standard HTTP response headers (<code>Retry-After</code>).
              </p>
            </section>

            <section>
              <h2 className="text-lg font-[600] text-[#111111]">4. Service Level &amp; Disclaimer</h2>
              <p className="mt-2">
                Flint is provided &ldquo;as is&rdquo; without warranty of any kind, either express or implied. While we employ rigorous mathematical testing, deterministic algorithms, and continuous integration to maximize correctness, we are not liable for production downtime resulting from misconfigured user rollout percentages or targeting rules.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-[600] text-[#111111]">5. Open Source &amp; Modifications</h2>
              <p className="mt-2">
                Flint is open source software. You are free to inspect, fork, and self-host the codebase in accordance with its open-source license.
              </p>
            </section>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
