"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { ShiftFormValues } from "@/features/shifts/schemas/shift";
import { ShiftScheduleDisplay } from "@/features/shifts/components/ShiftScheduleDisplay";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ShiftScheduleFieldsProps = {
  register: UseFormRegister<ShiftFormValues>;
  startTime: string;
  endTime: string;
  errors: FieldErrors<ShiftFormValues>;
};

export function ShiftScheduleFields({
  register,
  startTime,
  endTime,
  errors,
}: ShiftScheduleFieldsProps) {
  return (
    <div className="space-y-3 rounded-xl border border-border bg-card p-4">
      <Label className="block text-sm font-medium">Schedule</Label>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="startTime" className="text-xs text-muted-foreground">
            Start
          </Label>
          <Input id="startTime" type="datetime-local" {...register("startTime")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="endTime" className="text-xs text-muted-foreground">
            End
          </Label>
          <Input id="endTime" type="datetime-local" {...register("endTime")} />
        </div>
      </div>

      {errors.startTime ? (
        <p className="text-sm text-destructive">{errors.startTime.message}</p>
      ) : null}
      {errors.endTime ? (
        <p className="text-sm text-destructive">{errors.endTime.message}</p>
      ) : null}

      {startTime && endTime ? (
        <ShiftScheduleDisplay
          startTime={startTime}
          endTime={endTime}
          variant="detail"
        />
      ) : (
        <p className="text-sm text-muted-foreground">
          Pick start and end times to preview the shift duration.
        </p>
      )}
    </div>
  );
}
