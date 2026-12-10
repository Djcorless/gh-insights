import { Skeleton } from "../../components/Skeleton";

interface StatCardProps {
  label: string;
  value?: number;
  isLoading?: boolean;
}

export function StatCard({ label, value, isLoading }: StatCardProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
      <dt className="text-sm text-gray-600 dark:text-gray-400">{label}</dt>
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