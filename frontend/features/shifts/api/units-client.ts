import { apiFetch } from "@/lib/api-client/client";

export type Unit = {
  id: number;
  code: string;
  name: string;
};

export async function fetchUnits(): Promise<Unit[]> {
  return apiFetch<Unit[]>("/api/units");
}
