import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function SearchPage() {
  const [input, setInput] = useState("");
  const [recent, setRecent] = useLocalStorage<string[]>("recent-searches", []);
  const navigate = useNavigate();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const username = input.trim();
    if (!username) return;

    setRecent([username, ...recent.filter((u) => u !== username)].slice(0, 5));
    navigate(`/user/${encodeURIComponent(username)}`);
  }

  return (
    <main className="mx-auto max-w-xl space-y-8 p-6 pt-16">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Explore a GitHub profile</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Search a username to see languages, top repositories, and activity.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2">
        <label htmlFor="username" className="block text-sm font-medium">
          GitHub username
        </label>
        <div className="flex gap-2">
          <input
            id="username"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. octocat"
            autoComplete="off"
            className="min-w-0 flex-1 rounded-md border border-gray-300 bg-white px-3 py-2 dark:border-gray-600 dark:bg-gray-900"
          />
          <button
            type="submit"
            className="rounded-md bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:focus-visible:outline-blue-400"
          >
            Search
          </button>
        </div>
      </form>

      {recent.length > 0 && (
        <section aria-labelledby="recent-heading">
          <div className="mb-2 flex items-center justify-between">
            <h2 id="recent-heading" className="font-semibold">
              Recent searches
            </h2>
            <button
              onClick={() => setRecent([])}
              className="text-sm text-gray-600 underline hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
            >
              Clear
            </button>
          </div>
          <ul className="flex flex-wrap gap-2">
            {recent.map((name) => (
              <li key={name}>
                <Link
                  to={`/user/${encodeURIComponent(name)}`}
                  className="inline-block rounded-full border border-gray-300 px-3 py-1 text-sm hover:bg-gray-100 dark:border-gray-600 dark:hover:bg-gray-800"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}