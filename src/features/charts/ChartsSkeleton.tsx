import { Skeleton } from "../../components/Skeleton";

export function ChartsSkeleton() {
  return (
    <div role="status" className="grid gap-4 lg:grid-cols-2">
      <span className="sr-only">Loading charts…</span>
      <Skeleton className="h-96" />
      <Skeleton className="h-96" />
    </div>
  );
}