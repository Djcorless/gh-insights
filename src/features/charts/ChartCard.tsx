import type { ReactNode } from "react";

interface ChartCardProps {
  title: string;
  summary: string;
  className?: string;
  children: ReactNode;
}

export function ChartCard({ title, summary, className = "", children }: ChartCardProps) {
  return (
    <figure
      className={`rounded-lg border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900 ${className}`}
    >
      <figcaption className="mb-3 font-semibold">{title}</figcaption>
      <div role="img" aria-label={title} className="h-72">
        {children}
      </div>
      <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{summary}</p>
    </figure>
  );
}