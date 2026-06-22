import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getErrorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: string }).message);
  }
  return fallback;
}

export function formatDateTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "EUR",
  }).format(value);
}

function toDate(value: string): Date | null {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatShiftDate(value: string): string {
  const date = toDate(value);
  if (!date) return value;
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}

export function formatShiftTime(value: string): string {
  const date = toDate(value);
  if (!date) return value;
  return new Intl.DateTimeFormat(undefined, { timeStyle: "short" }).format(date);
}

export function formatShiftTimeRange(startTime: string, endTime: string): string {
  const start = toDate(startTime);
  const end = toDate(endTime);
  if (!start || !end) return `${startTime} – ${endTime}`;

  const sameDay = start.toDateString() === end.toDateString();
  if (sameDay) {
    return `${formatShiftTime(startTime)} – ${formatShiftTime(endTime)}`;
  }

  return `${formatDateTime(startTime)} – ${formatDateTime(endTime)}`;
}

export function formatShiftDuration(hours: number): string {
  const wholeHours = Math.floor(hours);
  const minutes = Math.round((hours - wholeHours) * 60);
  if (wholeHours === 0) return `${minutes} min`;
  if (minutes === 0) return `${wholeHours} h`;
  return `${wholeHours} h ${minutes} min`;
}

export function getShiftScheduleMeta(startTime: string, endTime: string) {
  const start = toDate(startTime);
  const end = toDate(endTime);
  if (!start || !end) return null;

  const hours = computeShiftDurationHours(startTime, endTime);
  const sameDay = start.toDateString() === end.toDateString();

  return {
    sameDay,
    dateLabel: formatShiftDate(startTime),
    endDateLabel: formatShiftDate(endTime),
    startTimeLabel: formatShiftTime(startTime),
    endTimeLabel: formatShiftTime(endTime),
    durationLabel: hours !== null ? formatShiftDuration(hours) : null,
  };
}

export function computeShiftDurationHours(
  startTime: string,
  endTime: string,
): number | null {
  const start = toDate(startTime);
  const end = toDate(endTime);
  if (!start || !end || end <= start) return null;
  return (end.getTime() - start.getTime()) / (1000 * 60 * 60);
}

export function computeTotalPay(
  hourlyRate: number,
  startTime: string,
  endTime: string,
): number | null {
  const hours = computeShiftDurationHours(startTime, endTime);
  if (hours === null || hourlyRate <= 0) return null;
  return Math.round(hourlyRate * hours * 100) / 100;
}

export function computeHourlyRate(
  totalPay: number,
  startTime: string,
  endTime: string,
): number | null {
  const hours = computeShiftDurationHours(startTime, endTime);
  if (hours === null || hours <= 0 || totalPay <= 0) return null;
  return Math.round((totalPay / hours) * 100) / 100;
}
