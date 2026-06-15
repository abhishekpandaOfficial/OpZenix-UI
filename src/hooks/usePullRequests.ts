import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";
import { getPullRequestsByRepository } from "@/api/pullRequests";

export function usePullRequests(repositoryId?: string) {
  return useQuery({
    queryKey: repositoryId
      ? queryKeys.pullRequestsByRepository(repositoryId)
      : queryKeys.pullRequests,
    queryFn: () => {
      if (!repositoryId) {
        throw new Error("repositoryId is required");
      }
      return getPullRequestsByRepository(repositoryId);
    },
    enabled: Boolean(repositoryId),
  });
}
