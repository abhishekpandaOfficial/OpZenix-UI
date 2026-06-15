import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";
import {
  createReviewForPullRequest,
  generateReview,
  getReviews,
  getReviewsByRepository,
  getReviewById,
} from "@/api/reviews";

export function useReviews(repositoryId?: string) {
  return useQuery({
    queryKey: repositoryId ? queryKeys.reviewsByRepository(repositoryId) : queryKeys.reviews,
    queryFn: () => (repositoryId ? getReviewsByRepository(repositoryId) : getReviews()),
  });
}

export function useReview(reviewId?: string) {
  return useQuery({
    queryKey: reviewId ? queryKeys.review(reviewId) : queryKeys.reviews,
    queryFn: () => {
      if (!reviewId) {
        throw new Error("reviewId is required");
      }
      return getReviewById(reviewId);
    },
    enabled: Boolean(reviewId),
  });
}

export function useCreateReview(pullRequestId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => createReviewForPullRequest(pullRequestId),
    onSuccess: (review) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.pullRequest(pullRequestId) });
      void queryClient.invalidateQueries({
        queryKey: queryKeys.reviewsByPullRequest(pullRequestId),
      });
      if (review.repositoryId) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.reviewsByRepository(review.repositoryId),
        });
      }
    },
  });
}

export function useGenerateReview(reviewId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => generateReview(reviewId),
    onSuccess: (review) => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.review(reviewId) });
      if (review.pullRequestId) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.reviewsByPullRequest(review.pullRequestId),
        });
      }
      if (review.repositoryId) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.reviewsByRepository(review.repositoryId),
        });
      }
      void queryClient.invalidateQueries({ queryKey: queryKeys.findingsByReview(reviewId) });
    },
  });
}
