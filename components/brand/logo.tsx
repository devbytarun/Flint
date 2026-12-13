import Link from "next/link";

import { cn } from "@/lib/utils";

export function FlintIcon({
  className = "size-6",
  iconClassName,
}: {
  className?: string;
  iconClassName?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("size-6 shrink-0", className)}
      aria-hidden="true"
    >
      <path
        d="M12.95 2H19V5.8L10.3 9.75H5V5.75L12.95 2Z"
        className={iconClassName || "fill-[#091124]"}
      />
      <path
        d="M12.3 9.55H19V13.1L11.4 16.35V18.2L7.65 22H5V12.8L12.3 9.55Z"
        className={iconClassName || "fill-[#091124]"}
      />
    </svg>
  );
}

export function Logo({
  className,
  iconClassName,
  textClassName,
  href = "/",
}: {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  href?: string;
}) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-2.5", className)}>
      <FlintIcon className="size-6" iconClassName={iconClassName || "fill-[#091124]"} />
      <span className={cn("text-[15px] font-semibold tracking-tight text-[#091124]", textClassName)}>
        Flint
      </span>
    </Link>
  );
}
