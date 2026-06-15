import { requestJson } from "./client";
import type { FindingsAnalytics, ProviderAnalytics, ReviewsOverTimePoint } from "@/types/analytics";

export function getFindingsAnalytics() {
  return requestJson<FindingsAnalytics>("/analytics/findings");
}

export function getProviderAnalytics() {
  return requestJson<ProviderAnalytics[]>("/analytics/providers");
}

export function getReviewsOverTimeAnalytics() {
  return requestJson<ReviewsOverTimePoint[]>("/analytics/reviews-over-time");
}
