"use client";

import React, { useState } from "react";
import { Check, Copy, Play, Terminal } from "lucide-react";

type TabId = "typescript" | "curl" | "nextjs" | "python";

const CODE_EXAMPLES: Record<TabId, { label: string; code: string; lang: string }> = {
  typescript: {
    label: "TypeScript SDK",
    lang: "typescript",
    code: `import { FlintClient } from "@flint/sdk";

const flint = new FlintClient({
  apiKey: process.env.FLINT_SERVER_KEY!,
});

// Sub-millisecond in-memory or edge evaluation
const isEnabled = await flint.isEnabled("new_dashboard", {
  targetingKey: "usr_9918",
  attributes: { plan: "pro", region: "us-east" },
});

if (isEnabled) {
  return <AnalyticsDashboardV2 />;
}`,
  },
  curl: {
    label: "cURL",
    lang: "bash",
    code: `curl -X POST https://api.flint.dev/v1/evaluate \\
  -H "Authorization: Bearer flint.prod.k8s_9921" \\
  -H "Content-Type: application/json" \\
  -d '{
    "context": {
      "targetingKey": "user_123",
      "attributes": { "plan": "pro" }
    },
    "flagKeys": ["new_dashboard"]
  }'`,
  },
  nextjs: {
    label: "Next.js Middleware",
    lang: "typescript",
    code: `import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { evaluateFlag } from "@/lib/flint-edge";

export async function middleware(req: NextRequest) {
  const userId = req.cookies.get("uid")?.value;
  const isV2 = await evaluateFlag("new_dashboard", userId);

  if (isV2) {
    return NextResponse.rewrite(new URL("/dashboard/v2", req.url));
  }
}`,
  },
  python: {
    label: "Python",
    lang: "python",
    code: `from flint import FlintClient

client = FlintClient(api_key="flint.prod.sec_771")

enabled = client.is_enabled(
    flag_key="new_dashboard",
    targeting_key="usr_442",
    attributes={"tier": "enterprise"}
)

if enabled:
    dispatch_v2_pipeline()`,
  },
};

export function InteractiveApiTerminal() {
  const [activeTab, setActiveTab] = useState<TabId>("typescript");
  const [copied, setCopied] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [evalCount, setEvalCount] = useState(1);

  const activeSnippet = CODE_EXAMPLES[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulate = () => {
    setEvaluating(true);
    setTimeout(() => {
      setEvaluating(false);
      setEvalCount((c) => c + 1);
    }, 280);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Code Editor Panel */}
      <div className="overflow-hidden rounded-[12px] border border-[#2a2a31] bg-[#101010] shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
        {/* Editor Tabs */}
        <div className="flex items-center justify-between border-b border-[#2a2a31] bg-[#16161a] px-3 py-2">
          <div className="flex items-center gap-1 overflow-x-auto">
            {(Object.keys(CODE_EXAMPLES) as TabId[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative rounded-[6px] px-2.5 py-1 font-mono text-xs transition-colors ${
                  activeTab === tab
                    ? "bg-[#24242a] font-semibold text-white shadow-xs"
                    : "text-[#a1a1aa] hover:text-white"
                }`}
              >
                {CODE_EXAMPLES[tab].label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 rounded-[6px] border border-[#2a2a31] bg-[#101010] px-2.5 py-1 font-mono text-xs text-[#a1a1aa] hover:text-white transition-colors"
              title="Copy code"
            >
              {copied ? (
                <>
                  <Check className="size-3 text-[#10b981]" />
                  <span className="text-[#10b981] text-[11px]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  <span className="text-[11px]">Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Code Content */}
        <div className="p-4 font-mono text-xs leading-relaxed overflow-x-auto text-[#a1a1aa]">
          <pre className="text-white/90 font-mono">
            <code>{activeSnippet.code}</code>
          </pre>
        </div>

        {/* Action footer */}
        <div className="flex items-center justify-between border-t border-[#2a2a31] bg-[#16161a] px-4 py-2.5 text-xs">
          <span className="font-mono text-[11px] text-[#6b7280]">Zero-dependency Edge runtime</span>
          <button
            type="button"
            onClick={handleSimulate}
            disabled={evaluating}
            className="flex items-center gap-1.5 rounded-[6px] bg-white px-3 py-1 font-mono text-xs font-semibold text-[#111111] hover:bg-[#f3f4f6] transition-colors"
          >
            <Play className={`size-3 ${evaluating ? "animate-spin" : ""}`} />
            <span>{evaluating ? "Evaluating..." : "Run Request"}</span>
          </button>
        </div>
      </div>

      {/* Live Response Panel */}
      <div className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#2a2a31] bg-[#101010] shadow-[0_4px_12px_rgba(0,0,0,0.15)]">
        <div className="border-b border-[#2a2a31] bg-[#16161a] px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="size-3.5 text-[#a1a1aa]" />
            <span className="font-mono text-xs text-[#a1a1aa]">RESPONSE BODY</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#10b981]">
            <span className="size-1.5 rounded-full bg-[#10b981]" />
            200 OK · 0.28ms
          </span>
        </div>

        <div className="p-4 font-mono text-xs leading-relaxed text-[#10b981] overflow-x-auto flex-1 bg-[#0d0d0f]">
          <pre>
            <code>{`{
  "status": "success",
  "latencyMs": 0.28,
  "evalCount": ${evalCount},
  "evaluations": {
    "new_dashboard": {
      "enabled": true,
      "reason": "TARGETING_RULE_MATCH",
      "matchedRule": "plan IN ['pro', 'enterprise']",
      "bucket": 42
    }
  }
}`}</code>
          </pre>
        </div>

        <div className="border-t border-[#2a2a31] bg-[#16161a] px-4 py-2.5 text-[11px] font-mono text-[#a1a1aa] flex items-center justify-between">
          <span>Audit Log #90128 recorded</span>
          <span className="text-white font-medium">SHA-256 Verified</span>
        </div>
      </div>
    </div>
  );
}
