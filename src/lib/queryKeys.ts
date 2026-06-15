export const queryKeys = {
  organizations: ["organizations"] as const,
  organization: (id: string) => ["organizations", id] as const,
  users: ["users"] as const,
  user: (id: string) => ["users", id] as const,
  memberships: ["memberships"] as const,
  repositories: ["repositories"] as const,
  repository: (id: string) => ["repositories", id] as const,
  repositoriesByOrganization: (organizationId: string) =>
    ["repositories", "organization", organizationId] as const,
  repositoryGithub: (owner: string, repo: string) =>
    ["repositories", "github", owner, repo] as const,
  repositoryBranches: (owner: string, repo: string) =>
    ["repositories", "github", owner, repo, "branches"] as const,
  repositoryCommits: (owner: string, repo: string, branch: string) =>
    ["repositories", "github", owner, repo, "commits", branch] as const,
  repositoryPullRequests: (owner: string, repo: string) =>
    ["repositories", "github", owner, repo, "pullrequests"] as const,
  pullRequests: ["pullrequests"] as const,
  pullRequest: (id: string) => ["pullrequests", id] as const,
  pullRequestsByRepository: (repositoryId: string) =>
    ["pullrequests", "repository", repositoryId] as const,
  branches: ["branches"] as const,
  branch: (id: string) => ["branches", id] as const,
  branchesByRepository: (repositoryId: string) => ["branches", "repository", repositoryId] as const,
  commits: ["commits"] as const,
  commit: (id: string) => ["commits", id] as const,
  commitsByBranch: (branchId: string) => ["commits", "branch", branchId] as const,
  reviews: ["reviews"] as const,
  review: (id: string) => ["reviews", id] as const,
  reviewsByPullRequest: (pullRequestId: string) =>
    ["reviews", "pullrequest", pullRequestId] as const,
  reviewsByRepository: (repositoryId: string) => ["reviews", "repository", repositoryId] as const,
  findings: ["findings"] as const,
  finding: (id: string) => ["findings", id] as const,
  findingsByReview: (reviewId: string) => ["findings", "review", reviewId] as const,
  dashboardOverview: ["dashboard", "overview"] as const,
  dashboardRecentReviews: ["dashboard", "recent-reviews"] as const,
  dashboardTopRepositories: ["dashboard", "top-repositories"] as const,
  dashboardActivity: ["dashboard", "activity"] as const,
  analyticsFindings: ["analytics", "findings"] as const,
  analyticsProviders: ["analytics", "providers"] as const,
  analyticsReviewsOverTime: ["analytics", "reviews-over-time"] as const,
} as const;
