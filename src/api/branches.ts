import { requestJson } from "./client";
import type { Branch } from "@/types/branch";

export function getBranchById(id: string) {
  return requestJson<Branch>(`/branches/${id}`);
}

export function getBranchesByRepository(repositoryId: string) {
  return requestJson<Branch[]>(`/branches/repository/${repositoryId}`);
}
