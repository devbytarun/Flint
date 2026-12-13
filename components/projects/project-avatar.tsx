"use client";

import { useSyncExternalStore } from "react";

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)",
  "linear-gradient(135deg, #E0E7FF 0%, #EEF2FF 100%)",
  "linear-gradient(135deg, #E2E8F0 0%, #F8FAFC 100%)",
];

export function getProjectAvatarStorageKey(slug: string): string {
  return `flint:project-avatar:${slug}`;
}

export function subscribeProjectAvatar(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("flint:avatar-updated", handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener("flint:avatar-updated", handler);
    window.removeEventListener("storage", handler);
  };
}

export function useProjectAvatarUrl(slug: string): string | null {
  return useSyncExternalStore(
    subscribeProjectAvatar,
    () => {
      try {
        return window.localStorage.getItem(getProjectAvatarStorageKey(slug));
      } catch {
        return null;
      }
    },
    () => null,
  );
}

export function ProjectAvatar({
  slug,
  name,
  index = 0,
  size = "md",
}: {
  slug: string;
  name: string;
  index?: number;
  size?: "sm" | "md" | "lg";
}) {
  const dataUrl = useProjectAvatarUrl(slug);

  const sizeClass =
    size === "sm"
      ? "size-8 rounded-[8px] text-[12px]"
      : size === "lg"
        ? "size-14 rounded-[12px] text-[16px]"
        : "size-11 rounded-[10px] text-[14px]";

  if (dataUrl) {
    return (
      <span
        className={`relative inline-block shrink-0 overflow-hidden border border-[#E2E8F0] bg-white ${sizeClass}`}
      >
        {/* Data URL comes directly from user's local file upload */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dataUrl} alt={`${name} icon`} className="h-full w-full object-cover" />
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center border border-[#E2E8F0] font-mono font-semibold text-[#1E3A8A] ${sizeClass}`}
      style={{ background: FALLBACK_GRADIENTS[index % FALLBACK_GRADIENTS.length] }}
    >
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
}
