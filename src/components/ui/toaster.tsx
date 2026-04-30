"use client";

import { X } from "lucide-react";

type Toast = {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "destructive";
};

type ToasterProps = {
  toasts: Toast[];
  onDismiss: (id: string) => void;
};

export function Toaster({ toasts, onDismiss }: ToasterProps) {
  return (
    <div className="fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2">
      {toasts.map((toast) => (
        <div
          className={`rounded-lg border bg-white px-4 py-3 shadow-lg ${
            toast.variant === "destructive"
              ? "border-[#f1cbd4] text-[#8f2f45]"
              : "border-[#e8e1da] text-[#222321]"
          }`}
          key={toast.id}
          role="status"
        >
          <div className="flex items-start gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{toast.title}</p>
              {toast.description && (
                <p className="mt-1 text-sm opacity-80">{toast.description}</p>
              )}
            </div>
            <button
              aria-label="Dismiss notification"
              className="grid size-6 shrink-0 place-items-center rounded-md opacity-70 transition hover:bg-black/5 hover:opacity-100"
              onClick={() => onDismiss(toast.id)}
              type="button"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export type { Toast };
