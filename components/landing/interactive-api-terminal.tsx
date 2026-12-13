"use client";

import { useState, type ReactNode } from "react";
import { Check, Copy, Play, Terminal } from "lucide-react";

type TabId = "typescript" | "curl" | "nextjs" | "python";

const CODE_EXAMPLES: Record<TabId, { label: string; code: string }> = {
  typescript: {
    label: "TypeScript SDK",
    code: `import { FlintClient } from "@flint/sdk";

const flint = new FlintClient({
  apiKey: process.env.FLINT_SERVER_KEY!,
});

const isEnabled = await flint.isEnabled("new_checkout", {
  targetingKey: "usr_9918",
  attributes: { plan: "pro", region: "us-east" },
});

if (isEnabled) {
  return renderCheckoutV2();
}`,
  },
  curl: {
    label: "cURL",
    code: `curl -X POST https://your-flint-host/api/v1/evaluate \\
  -H "Authorization: Bearer flint.production.k8s_9921" \\
  -H "Content-Type: application/json" \\
  -d '{
    "context": {
      "targetingKey": "usr_9918",
      "attributes": { "plan": "pro" }
    },
    "flagKeys": ["new_checkout"]
  }'`,
  },
  nextjs: {
    label: "Next.js Middleware",
    code: `import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { flint } from "@/lib/flint";

export async function middleware(req: NextRequest) {
  const userId = req.cookies.get("uid")?.value ?? "anon";
  const enabled = await flint.isEnabled("new_checkout", {
    targetingKey: userId,
  });

  if (enabled) {
    return NextResponse.rewrite(new URL("/checkout/v2", req.url));
  }
}`,
  },
  python: {
    label: "HTTP (Python)",
    code: `import os, requests

res = requests.post(
    "https://your-flint-host/api/v1/evaluate",
    headers={"Authorization": f"Bearer {os.environ['FLINT_KEY']}"},
    json={
        "context": {"targetingKey": "usr_9918", "attributes": {"plan": "pro"}},
        "flagKeys": ["new_checkout"],
    },
    timeout=1.5,
)
enabled = res.json()["evaluations"]["new_checkout"]["enabled"]`,
  },
};

const KEYWORDS = new Set([
  "import",
  "from",
  "const",
  "await",
  "if",
  "return",
  "export",
  "async",
  "function",
  "type",
  "new",
  "curl",
]);

function highlightCode(source: string): ReactNode[] {
  const tokenRegex =
    /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:import|from|const|await|if|return|export|async|function|type|new|curl|true|false|null)\b|\b\d+(?:\.\d+)?\b|[A-Za-z_][A-Za-z0-9_]*)/g;

  return source.split("\n").map((line, lineIdx) => {
    const parts: ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    tokenRegex.lastIndex = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
      if (match.index > lastIndex) {
        parts.push(
          <span key={`p-${lineIdx}-${lastIndex}`} className="text-[#94A3B8]">
            {line.slice(lastIndex, match.index)}
          </span>,
        );
      }

      const token = match[0];
      let cls = "text-[#E2E8F0]";

      if (token.startsWith('"') || token.startsWith("'")) {
        cls = "text-[#34D399]"; // Emerald green strings
      } else if (token === "true" || token === "false" || /^\d/.test(token)) {
        cls = "text-[#4ADE80]"; // Crisp green booleans & numbers
      } else if (KEYWORDS.has(token)) {
        cls = "text-[#60A5FA] font-medium"; // Cobalt sky keywords
      } else if (/^[A-Z]/.test(token) || token === "isEnabled" || token === "flint") {
        cls = "text-[#38BDF8]"; // Bright cyan-blue symbols
      }

      parts.push(
        <span key={`t-${lineIdx}-${match.index}`} className={cls}>
          {token}
        </span>,
      );

      lastIndex = tokenRegex.lastIndex;
    }

    if (lastIndex < line.length) {
      parts.push(
        <span key={`e-${lineIdx}`} className="text-[#94A3B8]">
          {line.slice(lastIndex)}
        </span>,
      );
    }

    return (
      <div key={`l-${lineIdx}`} className="min-h-[1.65em]">
        {parts.length > 0 ? parts : " "}
      </div>
    );
  });
}

export function InteractiveApiTerminal() {
  const [activeTab, setActiveTab] = useState<TabId>("typescript");
  const [copied, setCopied] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [evalCount, setEvalCount] = useState(1);

  const activeSnippet = CODE_EXAMPLES[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSimulate = () => {
    setEvaluating(true);
    setTimeout(() => {
      setEvaluating(false);
      setEvalCount((c) => c + 1);
    }, 220);
  };

  const responseJson = `{
  "status": "ok",
  "evalSequence": ${evalCount},
  "environment": "production",
  "evaluations": {
    "new_checkout": {
      "enabled": true,
      "reason": "TARGETING_RULE",
      "matchedRule": "plan IN ['pro']",
      "bucket": 14
    }
  }
}`;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-12">
      {/* Code Editor Panel — Neutral Charcoal Gray with Blue + Green Syntax */}
      <div className="overflow-hidden rounded-[12px] border border-[#272A34] bg-[#111317] shadow-[0_14px_36px_rgba(9,17,36,0.16)] lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#272A34] bg-[#181B22] px-3.5 py-2.5">
          <div className="flex flex-wrap items-center gap-1">
            {(Object.keys(CODE_EXAMPLES) as TabId[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-[6px] px-3 py-1.5 font-mono text-[12.5px] font-medium transition-colors ${
                  activeTab === tab
                    ? "bg-[#2563EB] text-white"
                    : "text-[#CBD5E1] hover:bg-[#232732] hover:text-white"
                }`}
              >
                {CODE_EXAMPLES[tab].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#323746] bg-[#1F232C] px-3 py-1.5 font-mono text-[12px] text-[#E2E8F0] transition-colors hover:border-[#475569] hover:text-white"
            aria-label="Copy code snippet"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-[#34D399]" aria-hidden="true" />
                <span className="text-[#34D399]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <div className="overflow-x-auto p-5 font-mono text-[13px] leading-[1.65]">
          <pre>
            <code>{highlightCode(activeSnippet.code)}</code>
          </pre>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#272A34] bg-[#181B22] px-4 py-3 font-mono text-[12px] text-[#CBD5E1]">
          <span>POST /api/v1/evaluate · Bearer key</span>
          <button
            type="button"
            onClick={handleSimulate}
            disabled={evaluating}
            className="inline-flex items-center gap-1.5 rounded-[6px] bg-[#2563EB] px-3.5 py-1.5 font-mono text-[12.5px] font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <Play className="size-3 fill-current" aria-hidden="true" />
            <span>{evaluating ? "Running…" : "Run request"}</span>
          </button>
        </div>
      </div>

      {/* Live Response Panel — Matching Charcoal Gray with Blue Keys & Green Values */}
      <div className="overflow-hidden rounded-[12px] border border-[#272A34] bg-[#111317] shadow-[0_14px_36px_rgba(9,17,36,0.16)] lg:col-span-5">
        <div className="flex items-center justify-between border-b border-[#272A34] bg-[#181B22] px-4 py-3">
          <div className="flex items-center gap-2">
            <Terminal className="size-4 text-[#60A5FA]" aria-hidden="true" />
            <span className="font-mono text-[12.5px] font-medium text-[#E2E8F0]">Response</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#34D399]">
            <span className="size-2 rounded-full bg-[#34D399]" aria-hidden="true" />
            200 OK
          </span>
        </div>

        <div className="overflow-x-auto bg-[#0D0F13] p-5 font-mono text-[13px] leading-[1.65]">
          <pre>
            <code>{highlightCode(responseJson)}</code>
          </pre>
        </div>

        <div className="flex items-center justify-between border-t border-[#272A34] bg-[#181B22] px-4 py-3 font-mono text-[12px] text-[#CBD5E1]">
          <span>X-RateLimit-Remaining: 119</span>
          <span className="text-[#34D399]">CORS enabled</span>
        </div>
      </div>
    </div>
  );
}
