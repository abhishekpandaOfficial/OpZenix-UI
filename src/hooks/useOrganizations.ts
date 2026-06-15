import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";
import { getOrganization } from "@/api/organizations";

export function useOrganization(organizationId?: string) {
  return useQuery({
    queryKey: organizationId ? queryKeys.organization(organizationId) : queryKeys.organizations,
    queryFn: () => {
      if (!organizationId) {
        throw new Error("organizationId is required");
      }
      return getOrganization(organizationId);
    },
    enabled: Boolean(organizationId),
  });
}
