"use client";

import { ArrowRight, Clock } from "lucide-react";
import { getShiftScheduleMeta } from "@/lib/utils";
import { cn } from "@/lib/utils";

type ShiftScheduleDisplayProps = {
  startTime: string;
  endTime: string;
  variant?: "compact" | "detail";
  className?: string;
};

export function ShiftScheduleDisplay({
  startTime,
  endTime,
  variant = "compact",
  className,
}: ShiftScheduleDisplayProps) {
  const meta = getShiftScheduleMeta(startTime, endTime);

  if (!meta) {
    return (
      <p className={cn("text-muted-foreground", className)}>
        Schedule unavailable
      </p>
    );
  }

  if (variant === "compact") {
    const scheduleLabel = meta.sameDay
      ? `${meta.dateLabel} · ${meta.startTimeLabel} – ${meta.endTimeLabel}`
      : `${meta.dateLabel}, ${meta.startTimeLabel} – ${meta.endDateLabel}, ${meta.endTimeLabel}`;

    return (
      <p className={cn("text-xs text-muted-foreground", className)}>
        <span>{scheduleLabel}</span>
        {meta.durationLabel ? (
          <>
            <span className="mx-1.5 text-border">·</span>
            <span className="font-medium text-foreground/80">{meta.durationLabel}</span>
          </>
        ) : null}
      </p>
    );
  }

  return (
    <div
      className={cn(
        "rounded-lg border border-border bg-field/60 px-4 py-3",
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Clock className="h-4 w-4" aria-hidden />
        </div>
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
            <span className="font-medium text-foreground">{meta.dateLabel}</span>
            {!meta.sameDay ? (
              <>
                <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
                <span className="font-medium text-foreground">{meta.endDateLabel}</span>
              </>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-foreground">
            <span className="rounded-md bg-background px-2 py-1 font-medium tabular-nums">
              {meta.startTimeLabel}
            </span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" aria-hidden />
            <span className="rounded-md bg-background px-2 py-1 font-medium tabular-nums">
              {meta.endTimeLabel}
            </span>
            {meta.durationLabel ? (
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                {meta.durationLabel}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
