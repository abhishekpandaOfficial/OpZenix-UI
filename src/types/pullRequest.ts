export type PullRequest = {
  id: string;
  repositoryId?: string;
  number?: string | number;
  title: string;
  author?: string;
  user?: {
    login?: string;
  };
  html_url?: string;
  reviewCount?: number;
  findingsCount?: number;
  status?: string;
  state?: string;
  createdAt?: string;
};
