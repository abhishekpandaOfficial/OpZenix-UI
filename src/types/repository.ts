export type Repository = {
  id: string;
  organizationId?: string;
  name: string;
  url?: string;
  provider?: string;
  owner?: string;
  branch?: string;
  health?: number;
  reviewsCount?: number;
  findingsCount?: number;
  lastSyncAt?: string;
};
