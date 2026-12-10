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

    // newest first, no duplicates, keep the last 5
    setRecent([username, ...recent.filter((u) => u !== username)].slice(0, 5));
    navigate(`/user/${encodeURIComponent(username)}`);
  }

  return (
    <main>
      <h1>GitHub Insights</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="username">GitHub username</label>
        <input
          id="username"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g. octocat"
          autoComplete="off"
        />
        <button type="submit">Search</button>
      </form>

      {recent.length > 0 && (
        <section aria-labelledby="recent-heading">
          <h2 id="recent-heading">Recent searches</h2>
          <ul>
            {recent.map((name) => (
              <li key={name}>
                <Link to={`/user/${encodeURIComponent(name)}`}>{name}</Link>
              </li>
            ))}
          </ul>
          <button onClick={() => setRecent([])}>Clear</button>
        </section>
      )}
    </main>
  );
}