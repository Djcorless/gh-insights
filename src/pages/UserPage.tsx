import Charts from "../features/charts/Charts";
import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { useUser } from "../hooks/useUser";
import { useRepos } from "../hooks/useRepos";
import { computeTotals } from "../utils/stats";
import { ErrorMessage } from "../components/ErrorMessage";
import { EmptyState } from "../components/EmptyState";
import {
  ProfileHeader,
  ProfileHeaderSkeleton,
} from "../features/profile/ProfileHeader";
import { StatCard } from "../features/profile/StatCard";

export default function UserPage() {
  const { username = "" } = useParams();
  const user = useUser(username);
  const repos = useRepos(username, user.isSuccess);

  const totals = useMemo(
    () => (repos.data ? computeTotals(repos.data) : undefined),
    [repos.data]
  );

  return (
    <main className="mx-auto max-w-4xl space-y-8 p-6">
      <Link to="/" className="text-blue-700 hover:underline">
        ← New search
      </Link>

      {/* Profile: loading / error / success */}
      {user.isPending && <ProfileHeaderSkeleton />}
      {user.isError && (
        <ErrorMessage message={user.error.message} onRetry={() => user.refetch()} />
      )}

      {user.isSuccess && (
        <>
          <ProfileHeader user={user.data} />

          <section aria-labelledby="stats-heading">
            <h2 id="stats-heading" className="sr-only">
              Statistics
            </h2>
            <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <StatCard label="Public repos" value={user.data.public_repos} />
              <StatCard label="Followers" value={user.data.followers} />
              <StatCard
                label="Total stars"
                value={totals?.stars}
                isLoading={repos.isPending}
              />
              <StatCard
                label="Total forks"
                value={totals?.forks}
                isLoading={repos.isPending}
              />
            </dl>
          </section>
            {repos.isSuccess && repos.data.length > 0 && (
            <section aria-labelledby="charts-heading">
                <h2 id="charts-heading" className="mb-3 text-xl font-semibold">
                Insights
                </h2>
                <Charts repos={repos.data} />
            </section>
            )}
          {/* Repos: error / empty (table arrives in Step 7) */}
          <section aria-labelledby="repos-heading">
            <h2 id="repos-heading" className="mb-3 text-xl font-semibold">
              Repositories
            </h2>
            {repos.isError && (
              <ErrorMessage
                message={repos.error.message}
                onRetry={() => repos.refetch()}
              />
            )}
            {repos.isSuccess && repos.data.length === 0 && (
              <EmptyState message="This user has no public repositories yet." />
            )}
            {repos.isSuccess && repos.data.length > 0 && (
              <p className="text-gray-600">
                {repos.data.length} repositories loaded. The table comes in Step 7.
              </p>
            )}
          </section>
        </>
      )}
    </main>
  );
}