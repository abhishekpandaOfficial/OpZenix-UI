import { useQuery } from "@tanstack/react-query";
import { getBranchesByRepository, getBranchById } from "@/api/branches";
import { queryKeys } from "@/lib/queryKeys";

export function useBranches(repositoryId?: string) {
  return useQuery({
    queryKey: repositoryId ? queryKeys.branchesByRepository(repositoryId) : queryKeys.branches,
    queryFn: () => {
      if (!repositoryId) {
        throw new Error("repositoryId is required");
      }
      return getBranchesByRepository(repositoryId);
    },
    enabled: Boolean(repositoryId),
  });
}

export function useBranch(branchId?: string) {
  return useQuery({
    queryKey: branchId ? queryKeys.branch(branchId) : queryKeys.branches,
    queryFn: () => {
      if (!branchId) {
        throw new Error("branchId is required");
      }
      return getBranchById(branchId);
    },
    enabled: Boolean(branchId),
  });
}
