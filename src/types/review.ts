export type Review = {
  id: string;
  pullRequestId?: string;
  repositoryId?: string;
  provider?: string;
  model?: string;
  status?: string;
  filesAnalyzed?: number;
  linesAnalyzed?: number;
  findingsCount?: number;
  summary?: string | null;
  cost?: string;
  createdAt?: string;
  createdAtUtc?: string;
  startedAtUtc?: string;
  completedAtUtc?: string;
};
