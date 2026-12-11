import { lazy, Suspense, useMemo } from "react";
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

const Charts = lazy(() => import("../features/charts/Charts"));
import RepoTable from "../features/repos/RepoTable";
import { ChartsSkeleton } from "../features/charts/ChartsSkeleton";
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
      <Link to="/" className="text-blue-700 hover:underline dark:text-blue-400">
        ← New search
      </Link>

      {user.isPending && <ProfileHeaderSkeleton />}
      {user.isError && (
        <div className="space-y-4">
          <h1 className="text-1xl font-bold">Couldn't load “{username}”</h1>
          <ErrorMessage message={user.error.message} onRetry={() => user.refetch()} />
        </div>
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
              <Suspense fallback={<ChartsSkeleton />}>
                <Charts repos={repos.data} />
              </Suspense>
            </section>
          )}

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
              <RepoTable repos={repos.data} />
            )}
          </section>
        </>
      )}
    </main>
  );
}