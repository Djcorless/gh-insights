import type { GitHubRepo } from "../api/types";

export function computeTotals(repos: GitHubRepo[]) {
  return repos.reduce(
    (totals, repo) => ({
      stars: totals.stars + repo.stargazers_count,
      forks: totals.forks + repo.forks_count,
    }),
    { stars: 0, forks: 0 }
  );
}