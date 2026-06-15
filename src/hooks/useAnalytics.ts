import { useQuery } from "@tanstack/react-query";
import {
  getFindingsAnalytics,
  getProviderAnalytics,
  getReviewsOverTimeAnalytics,
} from "@/api/analytics";
import { queryKeys } from "@/lib/queryKeys";

export function useFindingsAnalytics() {
  return useQuery({
    queryKey: queryKeys.analyticsFindings,
    queryFn: getFindingsAnalytics,
  });
}

export function useProviderAnalytics() {
  return useQuery({
    queryKey: queryKeys.analyticsProviders,
    queryFn: getProviderAnalytics,
  });
}

export function useReviewsOverTimeAnalytics() {
  return useQuery({
    queryKey: queryKeys.analyticsReviewsOverTime,
    queryFn: getReviewsOverTimeAnalytics,
  });
}
