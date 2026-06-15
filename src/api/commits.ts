import { requestJson } from "./client";
import type { Commit } from "@/types/commit";

export function getCommitById(id: string) {
  return requestJson<Commit>(`/commits/${id}`);
}

export function getCommitsByBranch(branchId: string) {
  return requestJson<Commit[]>(`/commits/branch/${branchId}`);
}
