"use client";

import { useActionState, useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { FieldError, Label } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getProjectAvatarStorageKey } from "@/components/projects/project-avatar";
import { createProjectAction, type ProjectFormState } from "@/server/actions/projects";

const initialState: ProjectFormState = {};

function deriveSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function CreateProjectForm() {
  const [state, formAction, pending] = useActionState(createProjectAction, initialState);
  const [nameValue, setNameValue] = useState(state.values?.name ?? "");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setFileError("Please choose a PNG, JPG, or WebP image.");
      return;
    }
    if (file.size > 512 * 1024) {
      setFileError("Image must be 512 KB or smaller.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = () => {
    const slug = deriveSlug(nameValue);
    if (slug && previewUrl) {
      try {
        window.localStorage.setItem(getProjectAvatarStorageKey(slug), previewUrl);
        window.dispatchEvent(new CustomEvent("flint:avatar-updated", { detail: { slug } }));
      } catch {
        // Ignore storage quota issues; project creation proceeds normally.
      }
    }
  };

  return (
    <form action={formAction} onSubmit={handleSubmit} className="space-y-4">
      {state.error ? (
        <p
          role="alert"
          className="rounded-[8px] border border-[#E11D48]/30 bg-[#FFF1F2] px-3.5 py-2.5 text-[14px] text-[#E11D48]"
        >
          {state.error}
        </p>
      ) : null}

      {/* Optional Project Image Upload */}
      <div className="space-y-1.5">
        <Label htmlFor="new-project-avatar">Project image (optional)</Label>
        <div className="flex items-center gap-3.5 rounded-[10px] border border-[#E6E8ED] bg-[#F8FAFC] p-3">
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Project icon preview"
              className="size-11 shrink-0 rounded-[9px] border border-[#DCE4EF] object-cover"
            />
          ) : (
            <span className="flex size-11 shrink-0 items-center justify-center rounded-[9px] border border-[#DCE4EF] bg-[#EEF4FF] font-mono text-[14px] font-semibold text-[#1447E6]">
              {(nameValue.trim() || "PR").slice(0, 2).toUpperCase()}
            </span>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              id="new-project-avatar"
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleFileChange}
              className="sr-only"
            />
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => fileInputRef.current?.click()}
            >
              <ImagePlus className="size-4" aria-hidden="true" />
              <span>{previewUrl ? "Change image" : "Upload image"}</span>
            </Button>
            {previewUrl ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setPreviewUrl(null);
                  if (fileInputRef.current) fileInputRef.current.value = "";
                }}
                className="text-[#E11D48] hover:bg-[#FFF1F2] hover:text-[#E11D48]"
              >
                <Trash2 className="size-4" aria-hidden="true" />
              </Button>
            ) : null}
          </div>
        </div>
        {fileError ? (
          <p role="alert" className="text-[13px] font-medium text-[#E11D48]">
            {fileError}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="name">Project name</Label>
        <Input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={60}
          placeholder="Acme Web"
          value={nameValue}
          onChange={(e) => setNameValue(e.target.value)}
          invalid={Boolean(state.fieldErrors?.name)}
        />
        <FieldError messages={state.fieldErrors?.name} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="description">Description</Label>
        <Input
          id="description"
          name="description"
          maxLength={300}
          placeholder="What are you shipping?"
          defaultValue={state.values?.description}
          invalid={Boolean(state.fieldErrors?.description)}
        />
        <FieldError messages={state.fieldErrors?.description} />
      </div>

      <Button type="submit" variant="cobalt" className="w-full" disabled={pending}>
        {pending ? "Creating…" : "Create project"}
      </Button>
    </form>
  );
}
