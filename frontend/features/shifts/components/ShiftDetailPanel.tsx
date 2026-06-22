"use client";

import { useShift } from "@/features/shifts/hooks/useShift";
import { CapacityGauge } from "@/features/shifts/components/CapacityGauge";
import { ShiftScheduleDisplay } from "@/features/shifts/components/ShiftScheduleDisplay";
import { ErrorAlert } from "@/components/ui/error-alert";
import { Skeleton } from "@/components/ui/skeleton";
import { CATEGORY_LABELS } from "@/features/shifts/schemas/shift";
import { formatCurrency, formatDateTime } from "@/lib/utils";

type ShiftDetailPanelProps = {
  id: number;
};

function DetailSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h3 className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {title}
      </h3>
      {children}
    </section>
  );
}

export function ShiftDetailPanel({ id }: ShiftDetailPanelProps) {
  const { shift, isLoading, error, notFound } = useShift(id);

  if (isLoading) {
    return (
      <div
        aria-busy="true"
        aria-label="Loading shift details"
        className="space-y-4 rounded-xl border border-border bg-card p-6 shadow-sm"
      >
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-foreground">Shift not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The shift you are looking for does not exist or may have been removed.
        </p>
      </div>
    );
  }

  if (error || !shift) {
    return <ErrorAlert>{error ?? "Failed to load shift."}</ErrorAlert>;
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      <div className="border-b border-border px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate text-lg font-semibold text-foreground">
                {shift.unit.name}
              </h2>
              <span className="rounded-md border border-border bg-background px-2 py-0.5 text-xs font-medium text-muted-foreground">
                {shift.category}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {CATEGORY_LABELS[shift.category]} · Shift #{shift.id}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Created {formatDateTime(shift.createdAt)}
            </p>
          </div>
          <CapacityGauge value={shift.capacity} size="md" />
        </div>
      </div>

      <div className="space-y-6 p-6">
        <DetailSection title="Schedule">
          <ShiftScheduleDisplay
            startTime={shift.startTime}
            endTime={shift.endTime}
            variant="detail"
          />
        </DetailSection>

        <DetailSection title="Pay">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-field/60 px-4 py-3">
              <p className="text-xs text-muted-foreground">Hourly rate</p>
              <p className="mt-1 text-lg font-semibold text-foreground">
                {formatCurrency(shift.hourlyRate)}
              </p>
            </div>
            <div className="rounded-lg border border-border bg-field/60 px-4 py-3">
              <p className="text-xs text-muted-foreground">Total pay</p>
              <p className="mt-1 text-lg font-semibold text-primary">
                {formatCurrency(shift.totalPay)}
              </p>
            </div>
          </div>
        </DetailSection>

        {shift.notes ? (
          <DetailSection title="Notes">
            <p className="rounded-lg border border-border bg-field/60 px-4 py-3 text-sm whitespace-pre-wrap text-foreground">
              {shift.notes}
            </p>
          </DetailSection>
        ) : null}
      </div>
    </div>
  );
}
