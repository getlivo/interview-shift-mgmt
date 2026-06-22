"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { fetchShift, type Shift } from "@/features/shifts/api/shifts-client";
import { getErrorMessage } from "@/lib/utils";

type ShiftState = {
  shift: Shift | null;
  isLoading: boolean;
  error: string | null;
  notFound: boolean;
};

const initialState: ShiftState = {
  shift: null,
  isLoading: true,
  error: null,
  notFound: false,
};

export function useShift(id: number) {
  const [state, setState] = useState<ShiftState>(initialState);
  const cancelRef = useRef<() => void>(() => {});

  const load = useCallback(async () => {
    cancelRef.current();
    let cancelled = false;
    cancelRef.current = () => {
      cancelled = true;
    };

    setState((prev) => ({ ...prev, isLoading: true, error: null, notFound: false }));

    try {
      const shift = await fetchShift(id);
      if (cancelled) return;
      setState({ shift, isLoading: false, error: null, notFound: false });
    } catch (error) {
      if (cancelled) return;
      const notFound =
        typeof error === "object" &&
        error !== null &&
        "status" in error &&
        (error as { status: number }).status === 404;
      setState({
        shift: null,
        isLoading: false,
        error: notFound
          ? "Shift not found."
          : getErrorMessage(error, "Failed to load shift."),
        notFound,
      });
    }
  }, [id]);

  useEffect(() => {
    void load();
    return () => cancelRef.current();
  }, [load]);

  return { ...state, refetch: load };
}
