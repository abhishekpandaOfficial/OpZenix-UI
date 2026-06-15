export const apiContext = {
  organizationId: import.meta.env.VITE_ORGANIZATION_ID,
  repositoryId: import.meta.env.VITE_REPOSITORY_ID,
  reviewId: import.meta.env.VITE_REVIEW_ID,
  pullRequestId: import.meta.env.VITE_PULL_REQUEST_ID,
} as const;
