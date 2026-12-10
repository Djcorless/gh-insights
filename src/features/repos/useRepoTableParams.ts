import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
  Updater,
} from "@tanstack/react-table";

export const PAGE_SIZE = 10;
const SORT_FIELDS = ["name", "stargazers_count", "forks_count", "updated_at"];

export function useRepoTableParams() {
  const [params, setParams] = useSearchParams();

  // Read values from the URL, falling back to safe defaults for bad input
  const query = params.get("q") ?? "";
  const language = params.get("lang") ?? "";
  const sortParam = params.get("sort") ?? "";
  const sortField = SORT_FIELDS.includes(sortParam) ? sortParam : "updated_at";
  const sortDesc = params.get("dir") !== "asc";
  const page = Math.max(1, Math.floor(Number(params.get("page"))) || 1);

  // Memoized so the table doesn't recompute when nothing changed
  const sorting = useMemo<SortingState>(
    () => [{ id: sortField, desc: sortDesc }],
    [sortField, sortDesc]
  );
  const columnFilters = useMemo<ColumnFiltersState>(
    () => (language ? [{ id: "language", value: language }] : []),
    [language]
  );
  const pagination = useMemo<PaginationState>(
    () => ({ pageIndex: page - 1, pageSize: PAGE_SIZE }),
    [page]
  );

  function update(changes: Record<string, string>, resetPage = true) {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        for (const [key, value] of Object.entries(changes)) {
          if (value) next.set(key, value);
          else next.delete(key); // empty value keeps the URL clean
        }
        if (resetPage) next.delete("page"); // new filter or sort means back to page 1
        return next;
      },
      { replace: true } // don't fill the back-button history with every keystroke
    );
  }

  return {
    query,
    language,
    sorting,
    columnFilters,
    pagination,
    setQuery: (value: string) => update({ q: value }),
    setLanguage: (value: string) => update({ lang: value }),
    setSorting: (updater: Updater<SortingState>) => {
      const next = typeof updater === "function" ? updater(sorting) : updater;
      const first = next[0];
      if (first) update({ sort: first.id, dir: first.desc ? "desc" : "asc" });
    },
    setPage: (value: number) => update({ page: value > 1 ? String(value) : "" }, false),
    clearFilters: () => update({ q: "", lang: "" }),
  };
}