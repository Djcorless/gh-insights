import { useQuery } from "@tanstack/react-query";
import { getRepos } from "../api/github";

export function useRepos(username: string) {
  return useQuery({
    queryKey: ["repos", username],
    queryFn: () => getRepos(username),
    enabled: username.length > 0,
  });
}