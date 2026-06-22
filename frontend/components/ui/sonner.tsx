"use client";

import { Toaster as Sonner } from "sonner";

export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast:
            "group toast bg-card text-foreground border border-border shadow-lg rounded-lg text-sm",
          description: "text-muted-foreground text-xs",
          success: "!border-primary/20",
        },
      }}
    />
  );
}
