"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createShift } from "@/features/shifts/api/shifts-client";
import { CapacityGauge } from "@/features/shifts/components/CapacityGauge";
import { ShiftPayFields } from "@/features/shifts/components/ShiftPayFields";
import { ShiftScheduleFields } from "@/features/shifts/components/ShiftScheduleFields";
import { useUnits } from "@/features/shifts/hooks/useUnits";
import {
  CATEGORY_OPTIONS,
  shiftFormSchema,
  type ShiftFormValues,
} from "@/features/shifts/schemas/shift";
import { Button } from "@/components/ui/button";
import { ErrorAlert } from "@/components/ui/error-alert";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { getErrorMessage } from "@/lib/utils";
import type { ApiError } from "@/lib/api-client/client";

const defaultValues: ShiftFormValues = {
  unitId: 0,
  category: "ENF",
  capacity: 1,
  startTime: "",
  endTime: "",
  hourlyRate: 0,
  notes: "",
};

function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-4">
      <div>
        <h2 className="text-sm font-medium text-foreground">{title}</h2>
        {description ? (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

export function ShiftCreateForm() {
  const router = useRouter();
  const { units, isLoading: unitsLoading, error: unitsError } = useUnits();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ShiftFormValues>({
    resolver: zodResolver(shiftFormSchema),
    defaultValues,
  });

  const unitId = watch("unitId");
  const startTime = watch("startTime");
  const endTime = watch("endTime");

  useEffect(() => {
    if (units.length > 0 && unitId === 0) {
      setValue("unitId", units[0].id, { shouldValidate: true });
    }
  }, [units, unitId, setValue]);

  async function onSubmit(values: ShiftFormValues) {
    setServerError(null);
    try {
      const created = await createShift({
        unitId: values.unitId,
        category: values.category,
        capacity: values.capacity,
        startTime: values.startTime,
        endTime: values.endTime,
        hourlyRate: values.hourlyRate,
        notes: values.notes?.trim() ? values.notes.trim() : null,
      });
      toast.success("Shift created.");
      router.push(`/?id=${created.id}`);
    } catch (error) {
      const apiError = error as ApiError;
      if (apiError.fieldErrors) {
        Object.entries(apiError.fieldErrors).forEach(([field, message]) => {
          if (field in defaultValues) {
            setError(field as keyof ShiftFormValues, { message });
          }
        });
      }
      setServerError(getErrorMessage(error, "Failed to create shift."));
    }
  }

  if (unitsLoading) {
    return (
      <div className="max-w-2xl space-y-4" aria-busy="true">
        <Skeleton className="h-32 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-32 w-full rounded-xl" />
      </div>
    );
  }

  if (unitsError) {
    return <ErrorAlert>{unitsError}</ErrorAlert>;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-4">
      {serverError ? <ErrorAlert>{serverError}</ErrorAlert> : null}

      <FormSection
        title="Where & who"
        description="Choose the unit, role, and how many people you need."
      >
        <div className="space-y-2">
          <Label htmlFor="unitId">Unit</Label>
          <Controller
            name="unitId"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value > 0 ? String(field.value) : undefined}
                onValueChange={(value) => field.onChange(Number(value))}
              >
                <SelectTrigger id="unitId">
                  <SelectValue placeholder="Select unit" />
                </SelectTrigger>
                <SelectContent>
                  {units.map((unit) => (
                    <SelectItem key={unit.id} value={String(unit.id)}>
                      {unit.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.unitId ? (
            <p className="text-sm text-destructive">{errors.unitId.message}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORY_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.category ? (
            <p className="text-sm text-destructive">{errors.category.message}</p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label className="block">Capacity</Label>
          <Controller
            name="capacity"
            control={control}
            render={({ field }) => (
              <CapacityGauge
                value={field.value}
                onChange={field.onChange}
                size="lg"
                className="flex"
              />
            )}
          />
          {errors.capacity ? (
            <p className="text-sm text-destructive">{errors.capacity.message}</p>
          ) : null}
        </div>
      </FormSection>

      <ShiftScheduleFields
        register={register}
        startTime={startTime}
        endTime={endTime}
        errors={errors}
      />

      <ShiftPayFields
        watch={watch}
        setValue={setValue}
        hourlyRateError={errors.hourlyRate?.message}
      />

      <FormSection title="Notes" description="Optional context for staff.">
        <textarea
          id="notes"
          rows={4}
          placeholder="Ward instructions, equipment, parking…"
          className="flex w-full rounded-md border border-input bg-field px-3 py-2 text-sm placeholder:text-muted-foreground outline-none focus-visible:border-ring focus-visible:outline-2 focus-visible:outline-ring focus-visible:-outline-offset-1"
          {...register("notes")}
        />
        {errors.notes ? (
          <p className="text-sm text-destructive">{errors.notes.message}</p>
        ) : null}
      </FormSection>

      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Creating…" : "Create shift"}
      </Button>
    </form>
  );
}
