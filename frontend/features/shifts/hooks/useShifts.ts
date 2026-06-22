"use client";

import { useCallback, useEffect, useState } from "react";
import {
  fetchShifts,
  type Category,
  type Shift,
} from "@/features/shifts/api/shifts-client";
import { getErrorMessage } from "@/lib/utils";

export type ShiftListFilters = {
  category?: Category;
};

type ShiftsState = {
  items: Shift[];
  isLoading: boolean;
  error: string | null;
};

const initialState: ShiftsState = {
  items: [],
  isLoading: true,
  error: null,
};

export function useShifts() {
  const [state, setState] = useState<ShiftsState>(initialState);
  const [filters, setFilters] = useState<ShiftListFilters>({});

  const load = useCallback(async (nextFilters: ShiftListFilters) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const items = await fetchShifts(nextFilters);
      setState({ items, isLoading: false, error: null });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: getErrorMessage(error, "Failed to load shifts."),
      }));
    }
  }, []);

  useEffect(() => {
    void load(filters);
  }, [filters, load]);

  return {
    ...state,
    filters,
    setFilters,
    refetch: () => load(filters),
  };
}
