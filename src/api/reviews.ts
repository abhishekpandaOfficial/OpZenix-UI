import { requestJson } from "./client";
import type { Review } from "@/types/review";

export function createReviewForPullRequest(pullRequestId: string) {
  return requestJson<Review>(`/reviews?pullRequestId=${encodeURIComponent(pullRequestId)}`, {
    method: "POST",
  });
}

export function getReviewById(id: string) {
  return requestJson<Review>(`/reviews/${id}`);
}

export function getReviews() {
  return requestJson<Review[]>("/reviews");
}

export function getReviewsByPullRequest(pullRequestId: string) {
  return requestJson<Review[]>(`/reviews/pullrequest/${pullRequestId}`);
}

export function getReviewsByRepository(repositoryId: string) {
  return requestJson<Review[]>(`/reviews/repository/${repositoryId}`);
}

export function generateReview(reviewId: string) {
  return requestJson<Review>(`/reviews/${reviewId}/generate`, { method: "POST" });
}

export function getReviewSummary(reviewId: string) {
  return requestJson<{
    reviewId: string;
    status?: string;
    reviewType?: string;
    aiProvider?: string;
    aiModel?: string;
    filesAnalyzed?: number;
    linesAnalyzed?: number;
    findingsCount?: number;
    highFindings?: number;
    mediumFindings?: number;
    lowFindings?: number;
  }>(`/reviews/${reviewId}/summary`);
}
