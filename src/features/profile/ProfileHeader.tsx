import type { GitHubUser } from "../../api/types";
import { Skeleton } from "../../components/Skeleton";

export function ProfileHeader({ user }: { user: GitHubUser }) {
  return (
    <header className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
      <img
        src={user.avatar_url}
        alt={`${user.login}'s avatar`}
        width={96}
        height={96}
        className="size-24 rounded-full border border-gray-200 dark:border-gray-700"
      />
      <div className="text-center sm:text-left">
        <h1 className="text-2xl font-bold">{user.name ?? user.login}</h1>
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-700 hover:underline dark:text-blue-400"
        >
          @{user.login}
        </a>
        {user.bio && (
          <p className="mt-2 max-w-prose text-gray-700 dark:text-gray-300">{user.bio}</p>
        )}
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {[user.location, user.company].filter(Boolean).join(" · ")}
        </p>
      </div>
    </header>
  );
}

export function ProfileHeaderSkeleton() {
  return (
    <div role="status" className="flex items-center gap-4">
      <span className="sr-only">Loading profile…</span>
      <Skeleton className="size-24 rounded-full" />
      <div className="flex-1 space-y-3">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-full max-w-md" />
      </div>
    </div>
  );
}