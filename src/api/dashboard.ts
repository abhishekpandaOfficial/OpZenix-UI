import { requestJson } from "./client";
import type {
  DashboardActivity,
  DashboardOverview,
  DashboardRepository,
  DashboardReview,
} from "@/types/dashboard";

export function getDashboardOverview() {
  return requestJson<DashboardOverview>("/dashboard/overview");
}

export function getDashboardRecentReviews() {
  return requestJson<DashboardReview[]>("/dashboard/recent-reviews");
}

export function getDashboardTopRepositories() {
  return requestJson<DashboardRepository[]>("/dashboard/top-repositories");
}

export function getDashboardActivity() {
  return requestJson<DashboardActivity[]>("/dashboard/activity");
}
