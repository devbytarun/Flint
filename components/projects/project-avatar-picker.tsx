"use client";

import { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  getProjectAvatarStorageKey,
  ProjectAvatar,
  useProjectAvatarUrl,
} from "@/components/projects/project-avatar";

const MAX_BYTES = 512 * 1024; // 512 KB

export function ProjectAvatarPicker({
  slug,
  name,
  disabled = false,
}: {
  slug: string;
  name: string;
  disabled?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const avatarUrl = useProjectAvatarUrl(slug);
  const hasImage = Boolean(avatarUrl);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a PNG, JPG, or WebP image.");
      return;
    }

    if (file.size > MAX_BYTES) {
      setError("Image must be 512 KB or smaller.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      try {
        window.localStorage.setItem(getProjectAvatarStorageKey(slug), reader.result);
        window.dispatchEvent(new CustomEvent("flint:avatar-updated", { detail: { slug } }));
      } catch {
        setError("Could not store image in browser storage.");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    setError(null);
    try {
      window.localStorage.removeItem(getProjectAvatarStorageKey(slug));
      if (inputRef.current) inputRef.current.value = "";
      window.dispatchEvent(new CustomEvent("flint:avatar-updated", { detail: { slug } }));
    } catch {
      setError("Could not remove image.");
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-4">
        <ProjectAvatar slug={slug} name={name} size="lg" />

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/svg+xml"
            onChange={handleFileChange}
            disabled={disabled}
            className="sr-only"
            id={`avatar-upload-${slug}`}
          />
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          >
            <ImagePlus className="size-4" aria-hidden="true" />
            <span>{hasImage ? "Replace image" : "Upload project image"}</span>
          </Button>

          {hasImage ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={disabled}
              onClick={handleRemove}
              className="text-[#E11D48] hover:bg-[#FFF1F2] hover:text-[#E11D48]"
            >
              <Trash2 className="size-4" aria-hidden="true" />
              <span>Remove</span>
            </Button>
          ) : null}
        </div>
      </div>

      <p className="text-[13px] text-[#64748B]">
        PNG, JPG, or WebP up to 512 KB. Displayed across project cards, the dashboard, and the sidebar.
      </p>

      {error ? (
        <p role="alert" className="text-[13px] font-medium text-[#E11D48]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
