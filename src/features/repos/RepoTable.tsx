import { useEffect, useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type FilterFn,
} from "@tanstack/react-table";
import type { GitHubRepo } from "../../api/types";
import { EmptyState } from "../../components/EmptyState";
import { useRepoTableParams } from "./useRepoTableParams";

// Search matches the repo name or description, case-insensitive
const repoSearch: FilterFn<GitHubRepo> = (row, _columnId, filterValue: string) => {
  const q = filterValue.trim().toLowerCase();
  if (!q) return true;
  const { name, description } = row.original;
  return (
    name.toLowerCase().includes(q) ||
    (description ?? "").toLowerCase().includes(q)
  );
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Defined outside the component so the reference is stable
const columns: ColumnDef<GitHubRepo>[] = [
  {
    accessorKey: "name",
    header: "Name",
    cell: ({ row }) => {
      const repo = row.original;
      return (
        <div className="min-w-48">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-blue-700 hover:underline dark:text-blue-400"
          >
            {repo.name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          {repo.fork && (
            <span className="ml-2 rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              Fork
            </span>
          )}
          {repo.archived && (
            <span className="ml-2 rounded bg-gray-100 px-1.5 py-0.5 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-300">
              Archived
            </span>
          )}
          {repo.description && (
            <p className="mt-1 max-w-md text-sm text-gray-600 dark:text-gray-400">{repo.description}</p>
          )}
        </div>
      );
    },
  },
  {
    accessorKey: "language",
    header: "Language",
    enableSorting: false,
    filterFn: "equals",
    cell: ({ getValue }) => getValue<string | null>() ?? "—",
  },
  {
    accessorKey: "stargazers_count",
    header: "Stars",
    cell: ({ getValue }) => getValue<number>().toLocaleString(),
  },
  {
    accessorKey: "forks_count",
    header: "Forks",
    cell: ({ getValue }) => getValue<number>().toLocaleString(),
  },
  {
    accessorKey: "updated_at",
    header: "Updated",
    sortingFn: "basic", // ISO date strings sort correctly as plain strings
    sortDescFirst: true, // newest first on the first click
    cell: ({ getValue }) => formatDate(getValue<string>()),
  },
];

export default function RepoTable({ repos }: { repos: GitHubRepo[] }) {
  const {
    query,
    language,
    sorting,
    columnFilters,
    pagination,
    setQuery,
    setLanguage,
    setSorting,
    setPage,
    clearFilters,
  } = useRepoTableParams();

  const languages = useMemo(
    () =>
      [...new Set(repos.map((r) => r.language).filter((l): l is string => l !== null))].sort(),
    [repos]
  );

  const table = useReactTable({
    data: repos,
    columns,
    state: { sorting, columnFilters, globalFilter: query, pagination },
    onSortingChange: setSorting,
    globalFilterFn: repoSearch,
    getColumnCanGlobalFilter: (column) => column.id === "name",
    enableSortingRemoval: false, // clicking toggles asc/desc, never "unsorted"
    enableMultiSort: false, // the URL only holds one sort
    autoResetPageIndex: false, // our hook resets the page itself
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const filteredCount = table.getFilteredRowModel().rows.length;
  const pageCount = table.getPageCount();
  const currentPage = pagination.pageIndex + 1;
  const hasFilters = query !== "" || language !== "";

  // A shared link like ?page=9 on a 2-page result: jump to the last real page
  useEffect(() => {
    if (pageCount > 0 && currentPage > pageCount) setPage(pageCount);
  }, [currentPage, pageCount, setPage]);

  return (
    <div>
      {/* Filters */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="flex-1">
          <label htmlFor="repo-search" className="block text-sm font-medium">
            Search repositories
          </label>
          <input
            id="repo-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name or description"
            autoComplete="off"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
          />
        </div>
        <div>
          <label htmlFor="repo-language" className="block text-sm font-medium">
            Language
          </label>
          <select
            id="repo-language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="mt-1 w-full rounded-md border-gray-300 bg-white dark:border-gray-600 dark:bg-gray-900"
          >
            <option value="">All languages</option>
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Screen readers hear this update as filters change */}
      <p aria-live="polite" className="mb-2 text-sm text-gray-600 dark:text-gray-400">
        Showing {filteredCount} of {repos.length} repositories
      </p>

      {filteredCount === 0 ? (
        <div className="space-y-3">
          <EmptyState message="No repositories match your filters." />
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50 "
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <>
          <div
            role="region"
            aria-label="Repositories table"
            tabIndex={0}
            className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700"
          >
            <table className="w-full border-collapse text-left">
              <thead className="bg-gray-50 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const sorted = header.column.getIsSorted();
                      const canSort = header.column.getCanSort();
                      return (
                        <th
                          key={header.id}
                          scope="col"
                          aria-sort={
                            sorted === "asc"
                              ? "ascending"
                              : sorted === "desc"
                                ? "descending"
                                : canSort
                                  ? "none"
                                  : undefined
                          }
                          className="px-4 py-3 font-semibold"
                        >
                          {canSort ? (
                            <button
                              type="button"
                              onClick={header.column.getToggleSortingHandler()}
                              className="inline-flex items-center gap-1 font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:focus-visible:outline-blue-400"
                            >
                              {flexRender(header.column.columnDef.header, header.getContext())}
                              <span aria-hidden="true">
                                {sorted === "asc" ? "▲" : sorted === "desc" ? "▼" : "↕"}
                              </span>
                            </button>
                          ) : (
                            flexRender(header.column.columnDef.header, header.getContext())
                          )}
                        </th>
                      );
                    })}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y 	divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900">
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3 align-top tabular-nums">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pageCount > 1 && (
            <nav aria-label="Pagination" className="mt-4 flex items-center justify-between">
              <button
                onClick={() => setPage(currentPage - 1)}
                disabled={!table.getCanPreviousPage()}
                className="rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:hover:bg-gray-800"
              >
                Previous
              </button>
              <span className="text-sm text-gray-700 dark:text-gray-300">
                Page {currentPage} of {pageCount}
              </span>
              <button
                onClick={() => setPage(currentPage + 1)}
                disabled={!table.getCanNextPage()}
                className="rounded-md border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-gray-600 dark:hover:bg-gray-800"
              >
                Next
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}