"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchUnits, type Unit } from "@/features/shifts/api/units-client";
import { getErrorMessage } from "@/lib/utils";

type UnitsState = {
  units: Unit[];
  isLoading: boolean;
  error: string | null;
};

const initialState: UnitsState = {
  units: [],
  isLoading: true,
  error: null,
};

export function useUnits() {
  const [state, setState] = useState<UnitsState>(initialState);

  const load = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const units = await fetchUnits();
      setState({ units, isLoading: false, error: null });
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: getErrorMessage(error, "Failed to load units."),
      }));
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { ...state, refetch: load };
}
