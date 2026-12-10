import { useQuery } from "@tanstack/react-query";
import { getRepos } from "../api/github";

export function useRepos(username: string, enabled = true) {
  return useQuery({
    queryKey: ["repos", username],
    queryFn: () => getRepos(username),
    enabled: enabled && username.length > 0,
  });
}