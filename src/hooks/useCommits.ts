import { useQuery } from "@tanstack/react-query";
import { getCommitById, getCommitsByBranch } from "@/api/commits";
import { queryKeys } from "@/lib/queryKeys";

export function useCommits(branchId?: string) {
  return useQuery({
    queryKey: branchId ? queryKeys.commitsByBranch(branchId) : queryKeys.commits,
    queryFn: () => {
      if (!branchId) {
        throw new Error("branchId is required");
      }
      return getCommitsByBranch(branchId);
    },
    enabled: Boolean(branchId),
  });
}

export function useCommit(commitId?: string) {
  return useQuery({
    queryKey: commitId ? queryKeys.commit(commitId) : queryKeys.commits,
    queryFn: () => {
      if (!commitId) {
        throw new Error("commitId is required");
      }
      return getCommitById(commitId);
    },
    enabled: Boolean(commitId),
  });
}
