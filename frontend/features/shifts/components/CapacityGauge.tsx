"use client";

import { User } from "lucide-react";
import { CAPACITY_OPTIONS } from "@/features/shifts/schemas/shift";
import { cn } from "@/lib/utils";

type CapacityGaugeProps = {
  value: number;
  onChange?: (value: number) => void;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const iconSizeClass = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-7 w-7",
} as const;

const slotPaddingClass = {
  sm: "p-1",
  md: "p-1.5",
  lg: "p-2",
} as const;

export function CapacityGauge({
  value,
  onChange,
  size = "md",
  className,
}: CapacityGaugeProps) {
  const label = `${value} ${value === 1 ? "person" : "people"} needed`;

  if (onChange === undefined) {
    return (
      <span
        className={cn("inline-flex shrink-0 items-center -space-x-1", className)}
        role="img"
        aria-label={label}
        title={label}
      >
        {Array.from({ length: value }).map((_, index) => (
          <User
            key={index}
            className={cn(iconSizeClass[size], "text-foreground")}
            strokeWidth={2}
            aria-hidden
          />
        ))}
      </span>
    );
  }

  return (
    <div
      className={cn("inline-flex items-center -space-x-1", className)}
      role="radiogroup"
      aria-label={label}
    >
      {CAPACITY_OPTIONS.map((slot) => {
        const filled = slot <= value;
        return (
          <button
            key={slot}
            type="button"
            role="radio"
            aria-checked={value === slot}
            aria-label={`${slot} ${slot === 1 ? "person" : "people"}`}
            onClick={() => onChange(slot)}
            className={cn("rounded-md transition-colors", slotPaddingClass[size])}
          >
            <User
              className={cn(
                iconSizeClass[size],
                "transition-colors",
                filled
                  ? "text-foreground"
                  : "text-muted-foreground/30 hover:text-muted-foreground/55",
              )}
              strokeWidth={2}
              aria-hidden
            />
          </button>
        );
      })}
    </div>
  );
}
