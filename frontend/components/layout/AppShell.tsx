"use client";

import { BreadcrumbProvider } from "@/lib/breadcrumb-context";
import { AppHeader } from "@/components/layout/AppHeader";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <BreadcrumbProvider>
      <AppHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8">{children}</main>
    </BreadcrumbProvider>
  );
}
