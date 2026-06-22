"use client";

import type { Shift } from "@/features/shifts/api/shifts-client";
import { CapacityGauge } from "@/features/shifts/components/CapacityGauge";
import { ShiftScheduleDisplay } from "@/features/shifts/components/ShiftScheduleDisplay";
import { CATEGORY_LABELS } from "@/features/shifts/schemas/shift";
import { Skeleton } from "@/components/ui/skeleton";
import { cn, formatCurrency } from "@/lib/utils";

type ShiftTableProps = {
  items: Shift[];
  isLoading: boolean;
  selectedId?: number | null;
  hasActiveFilter?: boolean;
  onSelect: (id: number) => void;
};

function ShiftRow({
  shift,
  isSelected,
  onSelect,
}: {
  shift: Shift;
  isSelected: boolean;
  onSelect: (id: number) => void;
}) {
  return (
    <article
      className={cn(
        "cursor-pointer rounded-xl border bg-card p-3.5 shadow-sm transition-all",
        isSelected
          ? "border-primary/40 bg-accent/50 shadow-md ring-1 ring-primary/20"
          : "border-border hover:border-primary/25 hover:shadow-md",
      )}
      tabIndex={0}
      role="button"
      aria-pressed={isSelected}
      aria-label={`View shift ${shift.id}, ${shift.unit.name}`}
      onClick={() => onSelect(shift.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(shift.id);
        }
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-xs font-semibold tracking-wide text-muted-foreground"
          aria-hidden
        >
          {shift.category}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {shift.unit.name}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {CATEGORY_LABELS[shift.category]}
              </p>
            </div>
            <CapacityGauge value={shift.capacity} size="sm" />
          </div>

          <ShiftScheduleDisplay
            startTime={shift.startTime}
            endTime={shift.endTime}
            variant="compact"
            className="mt-2"
          />

          <div className="mt-2 flex items-baseline justify-between gap-2">
            <span className="text-sm font-semibold text-primary">
              {formatCurrency(shift.totalPay)}
            </span>
            <span className="text-xs text-muted-foreground">
              {formatCurrency(shift.hourlyRate)}/hr
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function ShiftRowSkeleton() {
  return (
    <div className="rounded-xl border border-border bg-card p-3.5 shadow-sm">
      <div className="flex gap-3">
        <Skeleton className="h-10 w-10 shrink-0 rounded-lg" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-3 w-44" />
          <Skeleton className="h-3 w-36" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
    </div>
  );
}

export function ShiftTable({
  items,
  isLoading,
  selectedId,
  hasActiveFilter = false,
  onSelect,
}: ShiftTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-3" aria-busy="true" aria-label="Loading shifts">
        {Array.from({ length: 6 }).map((_, index) => (
          <ShiftRowSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-card px-4 py-12 text-center text-sm text-muted-foreground shadow-sm">
        {hasActiveFilter
          ? "No shifts match this category. Try a different one."
          : "No shifts yet. Create one to get started."}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((shift) => (
        <ShiftRow
          key={shift.id}
          shift={shift}
          isSelected={selectedId === shift.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
