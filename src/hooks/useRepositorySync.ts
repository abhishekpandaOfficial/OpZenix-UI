import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  syncBranchCommits,
  syncPullRequestFiles,
  syncRepositoryBranches,
  syncRepositoryPullRequests,
} from "@/api/repositories";
import { queryKeys } from "@/lib/queryKeys";

export function useSyncRepositoryBranches(repositoryId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => syncRepositoryBranches(repositoryId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.repository(repositoryId) });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.branchesByRepository(repositoryId),
      });
    },
  });
}

export function useSyncRepositoryPullRequests(repositoryId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => syncRepositoryPullRequests(repositoryId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.repository(repositoryId) });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.pullRequestsByRepository(repositoryId),
      });
      void queryClient.invalidateQueries({ queryKey: queryKeys.reviewsByRepository(repositoryId) });
    },
  });
}

export function useSyncBranchCommits(repositoryId: string, branchId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => syncBranchCommits(repositoryId, branchId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.repository(repositoryId) });
      void queryClient.invalidateQueries({ queryKey: queryKeys.branch(branchId) });
      void queryClient.invalidateQueries({ queryKey: queryKeys.commitsByBranch(branchId) });
    },
  });
}

export function useSyncPullRequestFiles(pullRequestId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => syncPullRequestFiles(pullRequestId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.pullRequest(pullRequestId) });
      void queryClient.invalidateQueries({ queryKey: queryKeys.reviews });
      void queryClient.invalidateQueries({ queryKey: queryKeys.findings });
    },
  });
}
