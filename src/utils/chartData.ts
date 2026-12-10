import type { GitHubRepo } from "../api/types";

export interface ChartDatum {
  name: string;
  value: number;
}

// Repos per language. Repos with no detected language are skipped.
// Beyond `maxSlices` languages, the rest are grouped into "Other".
export function languageBreakdown(repos: GitHubRepo[], maxSlices = 6): ChartDatum[] {
  const counts = new Map<string, number>();
  for (const repo of repos) {
    if (!repo.language) continue;
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  }

  const sorted = [...counts.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  if (sorted.length <= maxSlices) return sorted;

  const otherTotal = sorted
    .slice(maxSlices)
    .reduce((sum, d) => sum + d.value, 0);
  return [...sorted.slice(0, maxSlices), { name: "Other", value: otherTotal }];
}

// Most starred repos, highest first. Repos with 0 stars are left out.
export function topStarredRepos(repos: GitHubRepo[], limit = 10): ChartDatum[] {
  return [...repos]
    .filter((repo) => repo.stargazers_count > 0)
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, limit)
    .map((repo) => ({ name: repo.name, value: repo.stargazers_count }));
}

// Repos created per year, including years with zero so the line has no gaps.
export function reposCreatedPerYear(repos: GitHubRepo[]): ChartDatum[] {
  if (repos.length === 0) return [];

  const counts = new Map<number, number>();
  for (const repo of repos) {
    const year = new Date(repo.created_at).getFullYear();
    counts.set(year, (counts.get(year) ?? 0) + 1);
  }

  const years = [...counts.keys()];
  const first = Math.min(...years);
  const last = Math.max(...years);

  const result: ChartDatum[] = [];
  for (let year = first; year <= last; year++) {
    result.push({ name: String(year), value: counts.get(year) ?? 0 });
  }
  return result;
}