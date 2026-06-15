import { requestJson } from "./client";
import type { PullRequest } from "@/types/pullRequest";

export function getPullRequestById(id: string) {
  return requestJson<PullRequest>(`/pullrequests/${id}`);
}

export function getPullRequestsByRepository(repositoryId: string) {
  return requestJson<PullRequest[]>(`/pullrequests/repository/${repositoryId}`);
}
