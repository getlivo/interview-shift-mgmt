"use client";

import { ShiftCreateForm } from "@/features/shifts/components/ShiftCreateForm";
import { PageHeader } from "@/components/layout/PageHeader";

export function ShiftCreatePage() {
  return (
    <div>
      <PageHeader
        title="Create shift"
        description="Publish a new open shift for your facility."
      />
      <ShiftCreateForm />
    </div>
  );
}
