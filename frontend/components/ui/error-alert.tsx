"use client";

import { AlertCircle } from "lucide-react";

export function ErrorAlert({ children }: { children: React.ReactNode }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3"
    >
      <AlertCircle
        className="mt-0.5 h-5 w-5 shrink-0 text-destructive"
        aria-hidden
      />
      <p className="text-sm text-destructive">{children}</p>
    </div>
  );
}
