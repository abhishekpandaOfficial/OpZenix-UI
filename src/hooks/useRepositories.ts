import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";
import {
  getRepository,
  getRepositoryBranchesByGithub,
  getRepositoryCommitsByGithub,
  getRepositoryPullRequestsByGithub,
  getRepositoriesByOrganization,
} from "@/api/repositories";

export function useRepositories(organizationId?: string) {
  return useQuery({
    queryKey: organizationId
      ? queryKeys.repositoriesByOrganization(organizationId)
      : queryKeys.repositories,
    queryFn: () => {
      if (!organizationId) {
        throw new Error("organizationId is required");
      }
      return getRepositoriesByOrganization(organizationId);
    },
    enabled: Boolean(organizationId),
  });
}

export function useRepository(repositoryId?: string) {
  return useQuery({
    queryKey: repositoryId ? queryKeys.repository(repositoryId) : queryKeys.repositories,
    queryFn: () => {
      if (!repositoryId) {
        throw new Error("repositoryId is required");
      }
      return getRepository(repositoryId);
    },
    enabled: Boolean(repositoryId),
  });
}

export function useGithubBranches(owner?: string, repo?: string) {
  return useQuery({
    queryKey: owner && repo ? queryKeys.repositoryBranches(owner, repo) : queryKeys.branches,
    queryFn: () => {
      if (!owner || !repo) {
        throw new Error("owner and repo are required");
      }
      return getRepositoryBranchesByGithub(owner, repo);
    },
    enabled: Boolean(owner && repo),
  });
}

export function useGithubPullRequests(owner?: string, repo?: string) {
  return useQuery({
    queryKey:
      owner && repo ? queryKeys.repositoryPullRequests(owner, repo) : queryKeys.pullRequests,
    queryFn: () => {
      if (!owner || !repo) {
        throw new Error("owner and repo are required");
      }
      return getRepositoryPullRequestsByGithub(owner, repo);
    },
    enabled: Boolean(owner && repo),
  });
}

export function useGithubCommits(owner?: string, repo?: string, branch = "main") {
  return useQuery({
    queryKey: owner && repo ? queryKeys.repositoryCommits(owner, repo, branch) : queryKeys.commits,
    queryFn: () => {
      if (!owner || !repo) {
        throw new Error("owner and repo are required");
      }
      return getRepositoryCommitsByGithub(owner, repo, branch);
    },
    enabled: Boolean(owner && repo),
  });
}
