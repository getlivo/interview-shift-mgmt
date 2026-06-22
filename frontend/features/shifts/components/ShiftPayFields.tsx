"use client";

import { useEffect, useState } from "react";
import type { UseFormSetValue, UseFormWatch } from "react-hook-form";
import type { ShiftFormValues } from "@/features/shifts/schemas/shift";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  cn,
  computeHourlyRate,
  computeShiftDurationHours,
  computeTotalPay,
  formatCurrency,
  formatShiftDuration,
} from "@/lib/utils";

type PayInputMode = "hourly" | "total";

type ShiftPayFieldsProps = {
  watch: UseFormWatch<ShiftFormValues>;
  setValue: UseFormSetValue<ShiftFormValues>;
  hourlyRateError?: string;
};

export function ShiftPayFields({
  watch,
  setValue,
  hourlyRateError,
}: ShiftPayFieldsProps) {
  const [payMode, setPayMode] = useState<PayInputMode>("hourly");
  const [totalPayInput, setTotalPayInput] = useState("");

  const startTime = watch("startTime");
  const endTime = watch("endTime");
  const hourlyRate = watch("hourlyRate");

  const durationHours = computeShiftDurationHours(startTime, endTime);
  const totalPay =
    durationHours !== null && hourlyRate > 0
      ? computeTotalPay(hourlyRate, startTime, endTime)
      : null;

  useEffect(() => {
    if (payMode !== "total" || !totalPayInput) return;
    const parsed = Number(totalPayInput);
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    const derived = computeHourlyRate(parsed, startTime, endTime);
    if (derived !== null) {
      setValue("hourlyRate", derived, { shouldValidate: true });
    }
  }, [payMode, totalPayInput, startTime, endTime, setValue]);

  function switchMode(mode: PayInputMode) {
    setPayMode(mode);
    if (mode === "total" && totalPay !== null) {
      setTotalPayInput(String(totalPay));
    }
  }

  return (
    <div className="space-y-4 rounded-xl border border-border bg-card p-4">
      <div className="flex items-center justify-between gap-4">
        <Label className="text-sm font-medium">Pay</Label>
        <div className="flex rounded-lg border border-border bg-field p-0.5">
          <Button
            type="button"
            variant={payMode === "hourly" ? "default" : "ghost"}
            size="sm"
            className="h-8 rounded-md"
            onClick={() => switchMode("hourly")}
          >
            Hourly
          </Button>
          <Button
            type="button"
            variant={payMode === "total" ? "default" : "ghost"}
            size="sm"
            className="h-8 rounded-md"
            onClick={() => switchMode("total")}
          >
            Total
          </Button>
        </div>
      </div>

      {payMode === "hourly" ? (
        <div className="space-y-2">
          <Label htmlFor="hourlyRate" className="text-xs text-muted-foreground">
            Hourly rate (EUR)
          </Label>
          <Input
            id="hourlyRate"
            type="number"
            step="0.01"
            min="0"
            value={Number.isFinite(hourlyRate) && hourlyRate > 0 ? hourlyRate : ""}
            onChange={(event) => {
              const next = event.target.value === "" ? 0 : Number(event.target.value);
              setValue("hourlyRate", next, { shouldValidate: true });
            }}
          />
        </div>
      ) : (
        <div className="space-y-2">
          <Label htmlFor="totalPay" className="text-xs text-muted-foreground">
            Total pay (EUR)
          </Label>
          <Input
            id="totalPay"
            type="number"
            step="0.01"
            min="0"
            value={totalPayInput}
            onChange={(event) => setTotalPayInput(event.target.value)}
          />
          {!durationHours ? (
            <p className="text-sm text-muted-foreground">
              Set the schedule first to derive the hourly rate.
            </p>
          ) : null}
        </div>
      )}

      {hourlyRateError ? (
        <p className="text-sm text-destructive">{hourlyRateError}</p>
      ) : null}

      <div
        className={cn(
          "grid gap-3 rounded-lg bg-field/80 p-3 sm:grid-cols-3",
          !durationHours && "opacity-70",
        )}
      >
        <div>
          <p className="text-xs text-muted-foreground">Duration</p>
          <p className="mt-1 text-sm font-medium text-foreground">
            {durationHours ? formatShiftDuration(durationHours) : "—"}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Hourly rate</p>
          <p className="mt-1 text-sm font-medium text-foreground">
            {hourlyRate > 0 ? formatCurrency(hourlyRate) : "—"}
          </p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Total pay</p>
          <p className="mt-1 text-sm font-semibold text-primary">
            {totalPay !== null ? formatCurrency(totalPay) : "—"}
          </p>
        </div>
      </div>
    </div>
  );
}
