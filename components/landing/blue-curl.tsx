import { cn } from "@/lib/utils";

/**
 * Crisp blue curly loop line accent inspired by hand-drawn editorial flourishes
 * to give white sections visual rhythm tied to the cobalt hero palette.
 */
export function BlueCurlAccent({
  className,
  variant = "double-loop",
}: {
  className?: string;
  variant?: "double-loop" | "wave" | "corner-loop";
}) {
  if (variant === "wave") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 280 56"
        fill="none"
        className={cn("pointer-events-none select-none", className)}
      >
        <path
          d="M8 20C32 48 64 48 88 22C102 6 122 10 120 28C118 44 100 44 102 26C104 8 138 6 164 28C190 48 228 48 272 16"
          stroke="#2563EB"
          strokeOpacity="0.32"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === "corner-loop") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 180 72"
        fill="none"
        className={cn("pointer-events-none select-none", className)}
      >
        <path
          d="M10 14C24 46 56 54 74 36C88 22 74 8 62 20C50 32 62 56 96 54C128 52 148 34 170 18"
          stroke="#3B82F6"
          strokeOpacity="0.28"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 84"
      fill="none"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        d="M12 16C18 54 54 64 76 42C90 28 80 12 66 20C52 28 60 64 104 66C146 68 164 36 154 22C144 10 128 24 140 42C154 62 192 64 228 46"
        stroke="#2563EB"
        strokeOpacity="0.26"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
