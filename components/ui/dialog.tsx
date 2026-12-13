"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;

export function DialogContent({
  title,
  description,
  children,
  footer,
  width = 420,
  hideClose = false,
}: {
  title: string;
  description?: string;
  children?: ReactNode;
  footer?: ReactNode;
  width?: number;
  hideClose?: boolean;
}) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="flint-overlay fixed inset-0 z-40 bg-[#091124]/40 backdrop-blur-[3px]" />
      <DialogPrimitive.Content
        style={{ "--dialog-w": `${width}px` } as CSSProperties}
        className={cn(
          "flint-dialog fixed left-1/2 top-1/2 z-50 w-full max-w-[min(92vw,var(--dialog-w))] -translate-x-1/2 -translate-y-1/2 rounded-[14px] border border-[#DCE4EF] bg-white p-6 shadow-[0_24px_64px_rgba(9,17,36,0.22)] outline-none",
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <DialogPrimitive.Title className="text-[17px] font-semibold tracking-tight text-[#091124]">
              {title}
            </DialogPrimitive.Title>
            {description ? (
              <DialogPrimitive.Description className="mt-1.5 text-[14px] leading-relaxed text-[#475569]">
                {description}
              </DialogPrimitive.Description>
            ) : null}
          </div>
          {hideClose ? null : (
            <DialogPrimitive.Close
              aria-label="Close"
              className="-mr-1 -mt-1 cursor-pointer rounded-[6px] p-1.5 text-[#64748B] transition-colors hover:bg-[#F7F9FC] hover:text-[#091124]"
            >
              <X aria-hidden="true" className="size-4" />
            </DialogPrimitive.Close>
          )}
        </div>

        {children ? <div className="mt-4">{children}</div> : null}
        {footer ? <div className="mt-6 flex justify-end gap-2.5">{footer}</div> : null}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
