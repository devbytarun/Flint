import { cn } from "@/lib/utils";

export type BadgeTone = "neutral" | "accent" | "success" | "danger" | "warning" | "info";

const tones: Record<BadgeTone, string> = {
  neutral: "border-[#DCE4EF] bg-[#F7F9FC] text-[#334155]",
  accent: "border-[#1447E6]/25 bg-[#EEF4FF] text-[#1447E6]",
  success: "border-[#059669]/25 bg-[#ECFDF5] text-[#059669]",
  danger: "border-[#E11D48]/25 bg-[#FFF1F2] text-[#E11D48]",
  warning: "border-[#D97706]/25 bg-[#FFFBEB] text-[#B45309]",
  info: "border-[#2563EB]/25 bg-[#EFF6FF] text-[#1D4ED8]",
};

const roleTones: Record<string, BadgeTone> = {
  owner: "accent",
  admin: "success",
  member: "neutral",
};

export function Badge({
  children,
  tone,
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  className?: string;
}) {
  const resolved = tone ?? roleTones[String(children)] ?? "neutral";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[6px] border px-2 py-0.5 text-[12px] font-medium capitalize",
        tones[resolved],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Status dot + label. Text always accompanies color (a11y). */
export function StatusDot({
  on,
  label,
  className,
}: {
  on: boolean;
  label: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-[14px] text-[#091124]", className)}>
      <span
        aria-hidden="true"
        className={cn("size-2 rounded-full", on ? "bg-[#059669]" : "bg-[#94A3B8]")}
      />
      {label}
    </span>
  );
}

/** Maps an action name like "flag_config.updated" to a badge tone. */
export function actionTone(action: string): BadgeTone {
  if (action.endsWith(".deleted") || action.endsWith(".revoked")) return "danger";
  if (action.endsWith(".created")) return "success";
  return "neutral";
}
