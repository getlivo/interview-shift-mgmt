import { apiFetch } from "@/lib/api-client/client";
import type { Unit } from "@/features/shifts/api/units-client";

export type Category = "ENF" | "TCAE" | "DOC";
export type ShiftStatus = "OPEN" | "CANCELLED";

export type Shift = {
  id: number;
  unit: Unit;
  category: Category;
  capacity: number;
  startTime: string;
  endTime: string;
  hourlyRate: number;
  totalPay: number;
  status: ShiftStatus;
  notes: string | null;
  createdAt: string;
};

export type ShiftRequest = {
  unitId: number;
  category: Category;
  capacity: number;
  startTime: string;
  endTime: string;
  hourlyRate: number;
  notes?: string | null;
};

export type ShiftFilters = {
  category?: Category;
};

export async function fetchShifts(filters: ShiftFilters = {}): Promise<Shift[]> {
  const query = new URLSearchParams();
  if (filters.category) query.set("category", filters.category);
  const qs = query.toString();
  return apiFetch<Shift[]>(`/api/shifts${qs ? `?${qs}` : ""}`);
}

export async function fetchShift(id: number): Promise<Shift> {
  return apiFetch<Shift>(`/api/shifts/${id}`);
}

export async function createShift(request: ShiftRequest): Promise<Shift> {
  return apiFetch<Shift>("/api/shifts", {
    method: "POST",
    body: JSON.stringify(request),
  });
}
