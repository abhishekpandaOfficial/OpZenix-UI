import { useQuery } from "@tanstack/react-query";
import {
  getDashboardActivity,
  getDashboardOverview,
  getDashboardRecentReviews,
  getDashboardTopRepositories,
} from "@/api/dashboard";
import { queryKeys } from "@/lib/queryKeys";

export function useDashboardOverview() {
  return useQuery({
    queryKey: queryKeys.dashboardOverview,
    queryFn: getDashboardOverview,
  });
}

export function useDashboardRecentReviews() {
  return useQuery({
    queryKey: queryKeys.dashboardRecentReviews,
    queryFn: getDashboardRecentReviews,
  });
}

export function useDashboardTopRepositories() {
  return useQuery({
    queryKey: queryKeys.dashboardTopRepositories,
    queryFn: getDashboardTopRepositories,
  });
}

export function useDashboardActivity() {
  return useQuery({
    queryKey: queryKeys.dashboardActivity,
    queryFn: getDashboardActivity,
  });
}
