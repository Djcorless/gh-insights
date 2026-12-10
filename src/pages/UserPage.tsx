import { useParams, Link } from "react-router-dom";
import { useUser } from "../hooks/useUser";
import { useRepos } from "../hooks/useRepos";

export default function UserPage() {
  const { username = "" } = useParams();
  const user = useUser(username);
  const repos = useRepos(username);

  return (
    <main>
      <Link to="/">← New search</Link>

      {user.isPending && <p>Loading…</p>}

      {user.isError && (
        <div role="alert">
          <p>{user.error.message}</p>
          <button onClick={() => user.refetch()}>Try again</button>
        </div>
      )}

      {user.isSuccess && (
        <>
          <h1>{user.data.name ?? user.data.login}</h1>
          <p>
            {user.data.public_repos} repos
            {repos.isSuccess && ` (${repos.data.length} loaded)`}
          </p>
        </>
      )}
    </main>
  );
}