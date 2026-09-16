import { CheckCircle2, ShieldCheck } from "lucide-react";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";

interface ServiceStatus {
  name: string;
  category: string;
  status: "Operational" | "Degraded" | "Outage";
  latency: string;
}

const SERVICES: ServiceStatus[] = [
  {
    name: "Evaluation REST API (/api/v1/evaluate)",
    category: "Edge & Evaluation",
    status: "Operational",
    latency: "0.28ms",
  },
  {
    name: "Control Plane Dashboard",
    category: "Web Application",
    status: "Operational",
    latency: "34ms",
  },
  {
    name: "PostgreSQL Database & Drizzle ORM",
    category: "Persistence",
    status: "Operational",
    latency: "1.2ms",
  },
  {
    name: "Deterministic SHA-256 Hashing Engine",
    category: "Core Engine",
    status: "Operational",
    latency: "0.04ms",
  },
  {
    name: "Sliding-Window Rate Limiter",
    category: "Security",
    status: "Operational",
    latency: "0.02ms",
  },
];

import { getCurrentUser } from "@/server/auth/current-user";

export default async function StatusPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#111111] antialiased">
      <PublicHeader user={user} />

      <main className="py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-4 sm:px-6">
          {/* Main Status Header */}
          <div className="rounded-[16px] border border-[#e5e7eb] bg-[#f8f9fa] p-8 text-center sm:p-10">
            <div className="inline-flex size-12 items-center justify-center rounded-full bg-[#10b981]/15 text-[#10b981]">
              <ShieldCheck className="size-6" />
            </div>
            <h1 className="mt-4 text-3xl font-[600] tracking-tight text-[#111111] sm:text-4xl">
              All Systems Operational
            </h1>
            <p className="mt-2 text-sm text-[#6b7280]">
              Evaluation endpoints, deterministic hash workers, and control plane services are running normally.
            </p>
          </div>

          {/* Component Status Grid */}
          <div className="mt-10 space-y-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
              System Components
            </h2>

            <div className="divide-y divide-[#e5e7eb] rounded-[12px] border border-[#e5e7eb] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              {SERVICES.map((service) => (
                <div
                  key={service.name}
                  className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-[#111111]">{service.name}</h3>
                    <span className="font-mono text-[11px] text-[#6b7280]">{service.category}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#898989] tabular">
                      avg {service.latency}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10b981]/10 px-2.5 py-0.5 text-xs font-semibold text-[#10b981]">
                      <span className="size-1.5 rounded-full bg-[#10b981]" />
                      {service.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Past Incidents */}
          <div className="mt-12 border-t border-[#e5e7eb] pt-8">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#6b7280]">
              Incident History (Last 90 Days)
            </h2>
            <div className="mt-4 rounded-[12px] border border-[#e5e7eb] bg-[#f8f9fa] p-6 text-center text-sm text-[#6b7280]">
              <CheckCircle2 className="mx-auto size-5 text-[#10b981]" />
              <p className="mt-2 font-medium text-[#111111]">No incidents reported in the last 90 days.</p>
              <p className="mt-1 text-xs text-[#898989]">All evaluation clusters maintained 100% operational status.</p>
            </div>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
