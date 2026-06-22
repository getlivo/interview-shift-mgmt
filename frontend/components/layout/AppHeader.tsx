"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { useBreadcrumbLabel } from "@/lib/breadcrumb-context";
import { routeTitles } from "@/lib/route-registry";

function getBreadcrumbs(
  pathname: string,
  pageLabel: string | null,
): { href: string; label: string }[] {
  if (pathname === "/") {
    if (pageLabel) {
      return [
        { href: "/", label: routeTitles["/"] ?? "Shifts" },
        { href: "/", label: pageLabel },
      ];
    }
    return [{ href: "/", label: routeTitles["/"] ?? "Shifts" }];
  }

  const items: { href: string; label: string }[] = [
    { href: "/", label: routeTitles["/"] ?? "Shifts" },
  ];

  const segments = pathname.split("/").filter(Boolean);
  let accumulated = "";

  for (let i = 0; i < segments.length; i++) {
    accumulated += `/${segments[i]}`;
    const isLast = i === segments.length - 1;
    const staticTitle = routeTitles[accumulated];

    if (staticTitle) {
      items.push({ href: accumulated, label: staticTitle });
    } else if (isLast && pageLabel) {
      items.push({ href: accumulated, label: pageLabel });
    } else if (isLast) {
      items.push({ href: accumulated, label: "..." });
    }
  }

  return items;
}

export function AppHeader() {
  const pathname = usePathname();
  const pageLabel = useBreadcrumbLabel();
  const breadcrumbs = getBreadcrumbs(pathname, pageLabel);

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex h-14 max-w-7xl items-center px-4">
        <nav
          className="flex min-w-0 flex-1 items-center gap-1.5 text-sm"
          aria-label="Breadcrumb"
        >
          {breadcrumbs.map((crumb, index) => {
            const isLast = index === breadcrumbs.length - 1;

            return (
              <span key={crumb.href} className="flex min-w-0 items-center gap-1.5">
                {index > 0 ? (
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-muted-foreground/60"
                    aria-hidden
                  />
                ) : null}
                {isLast ? (
                  <span
                    className="truncate font-semibold text-foreground"
                    aria-current="page"
                  >
                    {crumb.label}
                  </span>
                ) : (
                  <Link
                    href={crumb.href}
                    className="truncate text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {crumb.label}
                  </Link>
                )}
              </span>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
