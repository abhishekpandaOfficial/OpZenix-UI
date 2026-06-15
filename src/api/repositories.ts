import { requestJson } from "./client";
import type { Branch } from "@/types/branch";
import type { Commit } from "@/types/commit";
import type { PullRequest } from "@/types/pullRequest";
import type { Repository } from "@/types/repository";

export function createRepository(payload: Partial<Repository> & Pick<Repository, "name">) {
  return requestJson<Repository>("/repositories", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getRepository(id: string) {
  return requestJson<Repository>(`/repositories/${id}`);
}

export function getRepositoriesByOrganization(organizationId: string) {
  return requestJson<Repository[]>(`/repositories/organization/${organizationId}`);
}

export function getRepositoryByGithub(owner: string, repo: string) {
  return requestJson<Repository>(`/repositories/github/${owner}/${repo}`);
}

export function getRepositoryBranchesByGithub(owner: string, repo: string) {
  return requestJson<Branch[]>(`/repositories/github/${owner}/${repo}/branches`);
}

export function getRepositoryCommitsByGithub(owner: string, repo: string, branch: string) {
  return requestJson<Commit[]>(`/repositories/github/${owner}/${repo}/commits/${branch}`);
}

export function getRepositoryPullRequestsByGithub(owner: string, repo: string) {
  return requestJson<PullRequest[]>(`/repositories/github/${owner}/${repo}/pullrequests`);
}

export function syncRepositoryBranches(repositoryId: string) {
  return requestJson<void>(`/repositories/${repositoryId}/sync-branches`, { method: "POST" });
}

export function syncRepositoryPullRequests(repositoryId: string) {
  return requestJson<void>(`/repositories/${repositoryId}/sync-pullrequests`, { method: "POST" });
}

export function syncBranchCommits(repositoryId: string, branchId: string) {
  return requestJson<void>(`/repositories/${repositoryId}/branches/${branchId}/sync-commits`, {
    method: "POST",
  });
}

export function syncPullRequestFiles(pullRequestId: string) {
  return requestJson<void>(`/repositories/pullrequests/${pullRequestId}/sync-files`, {
    method: "POST",
  });
}
