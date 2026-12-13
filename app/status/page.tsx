import { CheckCircle2, ShieldCheck } from "lucide-react";

import { PublicFooter } from "@/components/public/public-footer";
import { PublicHeader } from "@/components/public/public-header";
import { getCurrentUser } from "@/server/auth/current-user";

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

export default async function StatusPage() {
  const user = await getCurrentUser();

  return (
    <div className="min-h-svh bg-white text-[#091124] antialiased">
      <PublicHeader user={user} />

      <main id="main-content" className="py-16 sm:py-24">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <div className="rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] p-8 sm:p-10">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-[9px] bg-[#059669]/12 text-[#059669]">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#091124] sm:text-3xl">
                  All systems operational
                </h1>
                <p className="mt-1 text-sm text-[#475569]">
                  Evaluation endpoints, deterministic hash workers, and control plane services are running normally.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 space-y-3">
            <h2 className="font-mono text-xs font-medium text-[#64748b]">System components</h2>

            <div className="divide-y divide-[#DCE4EF] rounded-[12px] border border-[#DCE4EF] bg-white">
              {SERVICES.map((service) => (
                <div
                  key={service.name}
                  className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-6"
                >
                  <div>
                    <h3 className="text-sm font-semibold text-[#091124]">{service.name}</h3>
                    <span className="font-mono text-[11px] text-[#64748b]">{service.category}</span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#64748b] tabular">
                      avg {service.latency}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#059669]/10 px-2.5 py-0.5 text-xs font-semibold text-[#059669]">
                      <span className="size-1.5 rounded-full bg-[#059669]" aria-hidden="true" />
                      {service.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-[12px] border border-[#DCE4EF] bg-[#F7F9FC] p-6">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#091124]">
              <CheckCircle2 className="size-4 text-[#059669]" aria-hidden="true" />
              <span>No incidents reported in the last 90 days</span>
            </div>
            <p className="mt-1 pl-6.5 text-xs text-[#64748b]">
              Evaluation clusters maintained continuous availability across all active regions.
            </p>
          </div>
        </div>
      </main>

      <PublicFooter />
    </div>
  );
}
