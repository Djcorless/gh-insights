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
      className={`rounded-lg border border-gray-200 bg-white p-4 shadow-sm ${className}`}
    >
      <figcaption className="mb-3 font-semibold">{title}</figcaption>
      <div role="img" aria-label={title} className="h-72">
        {children}
      </div>
      <p className="mt-3 text-sm text-gray-600">{summary}</p>
    </figure>
  );
}