import { Suspense } from "react";
import { ShiftListPage } from "@/features/shifts/pages/ShiftListPage";
import { Skeleton } from "@/components/ui/skeleton";

function ShiftListFallback() {
  return (
    <div className="space-y-4" aria-busy="true">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<ShiftListFallback />}>
      <ShiftListPage />
    </Suspense>
  );
}
