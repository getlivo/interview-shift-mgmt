"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

type BreadcrumbContextValue = {
  pageLabel: string | null;
  setPageLabel: (label: string | null) => void;
};

const BreadcrumbContext = createContext<BreadcrumbContextValue>({
  pageLabel: null,
  setPageLabel: () => {},
});

export function BreadcrumbProvider({ children }: { children: React.ReactNode }) {
  const [pageLabel, setPageLabelState] = useState<string | null>(null);
  const setPageLabel = useCallback((label: string | null) => setPageLabelState(label), []);

  return (
    <BreadcrumbContext.Provider value={{ pageLabel, setPageLabel }}>
      {children}
    </BreadcrumbContext.Provider>
  );
}

export function useBreadcrumbLabel(): string | null {
  return useContext(BreadcrumbContext).pageLabel;
}

export function useSetBreadcrumbLabel(label: string | null): void {
  const { setPageLabel } = useContext(BreadcrumbContext);

  useEffect(() => {
    setPageLabel(label);
    return () => setPageLabel(null);
  }, [label, setPageLabel]);
}
