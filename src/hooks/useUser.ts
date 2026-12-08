import { useQuery } from "@tanstack/react-query";
import { getUser } from "../api/github";

export function useUser(username: string) {
  return useQuery({
    queryKey: ["user", username],
    queryFn: () => getUser(username),
    enabled: username.length > 0, // don't fetch for an empty username
  });
}