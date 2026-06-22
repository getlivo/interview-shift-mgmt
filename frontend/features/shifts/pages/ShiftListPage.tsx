"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import type { Category } from "@/features/shifts/api/shifts-client";
import { ShiftDetailPanel } from "@/features/shifts/components/ShiftDetailPanel";
import { ShiftTable } from "@/features/shifts/components/ShiftTable";
import { useShifts } from "@/features/shifts/hooks/useShifts";
import { CATEGORY_OPTIONS } from "@/features/shifts/schemas/shift";
import { PageHeader } from "@/components/layout/PageHeader";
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
import { useSetBreadcrumbLabel } from "@/lib/breadcrumb-context";

const ALL = "__all__";

function parseSelectedId(value: string | null): number | null {
  if (!value) return null;
  const id = Number(value);
  return Number.isFinite(id) && id > 0 ? id : null;
}

function ShiftDetailPlaceholder() {
  return (
    <div className="flex h-full min-h-[20rem] items-center justify-center rounded-xl border border-dashed border-border bg-card/50 p-8 text-center">
      <div className="max-w-xs space-y-2">
        <p className="text-sm font-medium text-foreground">Select a shift</p>
        <p className="text-sm text-muted-foreground">
          Choose a shift from the list to view its details here.
        </p>
      </div>
    </div>
  );
}

export function ShiftListPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedId = parseSelectedId(searchParams.get("id"));
  const { items, isLoading, error, filters, setFilters } = useShifts();
  const mobileDetailRef = useRef<HTMLElement>(null);
  const userSelectedRef = useRef(false);

  useSetBreadcrumbLabel(selectedId ? `Shift #${selectedId}` : null);

  useEffect(() => {
    if (isLoading || items.length === 0) return;
    if (selectedId && items.some((shift) => shift.id === selectedId)) return;
    if (selectedId) return;

    router.replace(`/?id=${items[0].id}`, { scroll: false });
  }, [isLoading, items, selectedId, router]);

  useEffect(() => {
    if (!userSelectedRef.current || !selectedId) return;
    userSelectedRef.current = false;

    if (
      typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1023px)").matches
    ) {
      requestAnimationFrame(() => {
        mobileDetailRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  }, [selectedId]);

  function selectShift(id: number) {
    userSelectedRef.current = true;
    router.replace(`/?id=${id}`, { scroll: false });
  }

  return (
    <div>
      <PageHeader
        title="Shifts"
        description="Published facility shifts, newest first."
        action={
          <Button asChild size="sm">
            <Link href="/shifts/new">Create shift</Link>
          </Button>
        }
      />

      <div className="mb-4 max-w-xs space-y-2">
        <Label htmlFor="category-filter">Category</Label>
        <Select
          value={filters.category ?? ALL}
          onValueChange={(value) =>
            setFilters({
              ...filters,
              category: value === ALL ? undefined : (value as Category),
            })
          }
        >
          <SelectTrigger id="category-filter">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>All categories</SelectItem>
            {CATEGORY_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {error ? (
        <div className="mb-4">
          <ErrorAlert>{error}</ErrorAlert>
        </div>
      ) : null}

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(20rem,24rem)_1fr]">
        <section aria-label="Shift list" className="min-w-0">
          <ShiftTable
            items={items}
            isLoading={isLoading}
            selectedId={selectedId}
            hasActiveFilter={Boolean(filters.category)}
            onSelect={selectShift}
          />
        </section>

        <section
          aria-label="Shift details"
          className="hidden min-w-0 lg:block lg:sticky lg:top-8"
        >
          {selectedId ? (
            <ShiftDetailPanel id={selectedId} />
          ) : (
            <ShiftDetailPlaceholder />
          )}
        </section>
      </div>

      {selectedId ? (
        <section
          ref={mobileDetailRef}
          aria-label="Shift details"
          className="mt-6 scroll-mt-6 lg:hidden"
        >
          <ShiftDetailPanel id={selectedId} />
        </section>
      ) : null}
    </div>
  );
}
