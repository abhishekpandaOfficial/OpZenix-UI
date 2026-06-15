export type DashboardOverview = {
  repositories: number;
  pullRequests: number;
  reviews: number;
  findings: number;
};

export type DashboardReview = {
  reviewId: string;
  pullRequestId?: string;
  status?: string;
  reviewType?: string;
  aiProvider?: string;
  aiModel?: string;
  findingsCount?: number;
  createdAtUtc?: string;
};

export type DashboardRepository = {
  repositoryId: string;
  name: string;
  pullRequests: number;
  branches: number;
  commits: number;
};

export type DashboardActivity = {
  activityType: string;
  title: string;
  description: string;
  createdAtUtc?: string;
};
