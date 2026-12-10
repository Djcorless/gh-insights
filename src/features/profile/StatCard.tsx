import { Skeleton } from "../../components/Skeleton";

interface StatCardProps {
  label: string;
  value?: number;
  isLoading?: boolean;
}

export function StatCard({ label, value, isLoading }: StatCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <dt className="text-sm text-gray-600">{label}</dt>
      <dd className="mt-1 text-2xl font-semibold">
        {isLoading ? (
          <>
            <Skeleton className="h-8 w-16" />
            <span className="sr-only">Loading</span>
          </>
        ) : value === undefined ? (
          "—"
        ) : (
          value.toLocaleString()
        )}
      </dd>
    </div>
  );
}