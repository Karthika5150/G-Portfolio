"use client";

import { useEffect, useRef } from "react";

/**
 * Shared accessible native <dialog> wrapper following modern web modal guidance:
 * - Uses showModal() for top-layer + inert backdrop + Esc dismissal
 * - Supports light-dismiss via closedby="any" + pointer fallback where unsupported
 * - Relies on CSS overscroll-behavior: contain instead of locking body overflow
 */
export default function ModalDialog({
  open,
  onClose,
  titleId,
  children,
  maxWidthClass = "max-w-3xl",
}: {
  open: boolean;
  onClose: () => void;
  titleId: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);

    // Fallback for browsers without <dialog closedby="any">
    let cleanupOutside: (() => void) | undefined;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupOutside = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupOutside?.();
    };
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className={`w-[min(94dvw,56rem)] ${maxWidthClass} overflow-visible rounded-3xl`}
    >
      {open ? (
        <div className="relative max-h-[88dvh] overflow-y-auto rounded-3xl border-[3px] border-wine bg-paper p-5 text-wine shadow-[10px_10px_0_var(--color-wine)] sm:p-8">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Close dialog"
            className="no-print sticky float-right top-0 z-10 ml-3 grid size-10 cursor-pointer place-items-center rounded-full border-2 border-wine bg-cream text-lg font-extrabold text-maroon shadow-[2px_2px_0_var(--color-wine)] transition hover:bg-marigold"
          >
            ✕
          </button>
          {children}
        </div>
      ) : null}
    </dialog>
  );
}
