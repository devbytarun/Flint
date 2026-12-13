import { cn } from "@/lib/utils";

export function RolloutBar({
  percent,
  disabled = false,
  showTicks = true,
  className,
}: {
  percent: number;
  disabled?: boolean;
  showTicks?: boolean;
  className?: string;
}) {
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div className={cn("w-full", className)}>
      <div
        role="img"
        aria-label={disabled ? "Flag disabled" : `Rolling out to ${clamped}% of users`}
        className="h-2 w-full overflow-hidden rounded-full bg-[#EDF2F7]"
      >
        <div
          className={cn(
            "h-full rounded-full transition-[width] duration-300 ease-out",
            disabled ? "bg-[#CBD5E1]" : "bg-[#1447E6]",
          )}
          style={{ width: `${disabled ? 0 : clamped}%` }}
        />
      </div>
      {showTicks ? (
        <div className="mt-2 flex justify-between font-mono text-[12px] text-[#64748B] tabular">
          <span>0%</span>
          <span>25%</span>
          <span>50%</span>
          <span>75%</span>
          <span>100%</span>
        </div>
      ) : null}
    </div>
  );
}
