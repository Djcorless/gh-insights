import type { GitHubUser, GitHubRepo } from "./types";

const BASE_URL = "https://api.github.com";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(path: string): Promise<T> {
  let res: Response;

  try {
    res = await fetch(`${BASE_URL}${path}`, {
      headers: { Accept: "application/vnd.github+json" },
    });
  } catch {
    // fetch only throws when the network fails
    throw new ApiError(0, "Network error. Check your connection.");
  }

  if (!res.ok) {
    const rateLimited =
      res.status === 429 ||
      (res.status === 403 && res.headers.get("x-ratelimit-remaining") === "0");

    if (res.status === 404) throw new ApiError(404, "User not found");
    if (rateLimited) {
      throw new ApiError(res.status, "Rate limit reached. Try again later.");
    }
    throw new ApiError(res.status, "Something went wrong");
  }

  return res.json() as Promise<T>;
}

export const getUser = (username: string) =>
  request<GitHubUser>(`/users/${encodeURIComponent(username)}`);

export const getRepos = (username: string) =>
  request<GitHubRepo[]>(
    `/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`
  );